import React, { useContext, useEffect, useMemo, useState } from "react";
import { Form, Formik, FormikHelpers, useFormikContext } from "formik";
import { useNavigate, useSearchParams } from "react-router-dom";

import { AdminLoginIcon, MyButton, MyInput, UserLoginIcon, VendorIcon } from "components";
import { AuthContext } from "../context";
import Logo from "assets/logo.jpg";
import { ApiUrl, PageLinks } from "constant";
import { QueryNames, UserType } from "interfaces";
import { OtpFormik } from "../helpers";
import { Api } from "services";
import {
  clearVendorDomainSession,
  getDomainHostContext,
  getVendorDomainSession,
  setVendorDomainSession,
} from "utils";

type VendorDomainDetail = {
  slug: string;
  workspaceID?: string;
  vendorName?: string;
  vendorLogo?: string;
};

const MIN_LOADER_DELAY_MS = 500;

function OTPVerificationPage() {
  const { validateOTPHandler } = useContext(AuthContext);
  const { getApi } = useMemo(() => Api(), []);
  const [query] = useSearchParams();
  const navigate = useNavigate();
  const domainContext = useMemo(() => getDomainHostContext(), []);

  const email = query.get(QueryNames.EMAIL) || "";
  const token = decodeURIComponent(query.get(QueryNames.TOKEN) || "");
  const userTypeQuery = query.get(QueryNames.USER_TYPE);
  const workspaceIDQuery = query.get(QueryNames.WORKSPACE_ID) || "";

  const [vendorDomainDetail, setVendorDomainDetail] = useState<VendorDomainDetail | null>(null);
  const [invalidVendorDomain, setInvalidVendorDomain] = useState(false);
  const [isPreparing, setIsPreparing] = useState(true);
  const [loaderProgress, setLoaderProgress] = useState(14);

  const otpUserType = useMemo(() => {
    if (domainContext.mode === "admin") return UserType.HYRE;
    if (domainContext.mode === "app") return UserType.USER;
    if (domainContext.mode === "vendor") return UserType.INTERNATIONAL_CARGO_VENDOR;

    if (
      userTypeQuery === UserType.HYRE ||
      userTypeQuery === UserType.USER ||
      userTypeQuery === UserType.INTERNATIONAL_CARGO_VENDOR
    ) {
      return userTypeQuery;
    }
    return UserType.USER;
  }, [domainContext.mode, userTypeQuery]);

  useEffect(() => {
    if (!isPreparing) return;
    const interval = setInterval(() => {
      setLoaderProgress((prev) => {
        if (prev >= 90) return prev;
        const step = Math.max(1, Math.round((90 - prev) / 8));
        return Math.min(90, prev + step);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [isPreparing]);

  useEffect(() => {
    let alive = true;

    const prepareUI = async () => {
      const minDelay = new Promise((resolve) => setTimeout(resolve, MIN_LOADER_DELAY_MS));

      try {
        if (domainContext.mode === "vendor" && domainContext.slug) {
          const cachedDetail = getVendorDomainSession();
          if (cachedDetail?.slug === domainContext.slug) {
            if (!alive) return;
            setVendorDomainDetail(cachedDetail);
            setInvalidVendorDomain(false);
            return;
          }

          const res = await getApi(ApiUrl.vendor.get_validateSlug(domainContext.slug));
          if (!res?.data?.exists) {
            if (!alive) return;
            clearVendorDomainSession();
            navigate("/404", { replace: true });
            return;
          } else {
            const detail: VendorDomainDetail = {
              slug: domainContext.slug,
              workspaceID: res?.data?.workspaceId,
              vendorName: res?.data?.vendorName,
              vendorLogo: res?.data?.vendorLogo,
            };
            if (!alive) return;
            setVendorDomainDetail(detail);
            setVendorDomainSession(detail);
            setInvalidVendorDomain(false);
          }
        } else {
          clearVendorDomainSession();
          setVendorDomainDetail(null);
          setInvalidVendorDomain(false);
        }
      } catch {
        if (!alive) return;
        if (domainContext.mode === "vendor") {
          clearVendorDomainSession();
          navigate("/404", { replace: true });
          return;
        }
      } finally {
        await minDelay;
        if (!alive) return;
        setLoaderProgress(100);
        setIsPreparing(false);
      }
    };

    void prepareUI();

    return () => {
      alive = false;
    };
  }, [domainContext.mode, domainContext.slug, getApi, navigate]);

  const effectiveWorkspaceID = workspaceIDQuery || vendorDomainDetail?.workspaceID || "";

  const getOtpIcon = () => {
    if (otpUserType === UserType.HYRE) {
      return (
        <div className="w-[80px] h-[80px] flex items-center justify-center">
          <AdminLoginIcon />
        </div>
      );
    }
    if (otpUserType === UserType.USER) {
      return (
        <div className="w-[80px] h-[80px] flex items-center justify-center">
          <UserLoginIcon />
        </div>
      );
    }
    if (vendorDomainDetail?.vendorLogo) {
      return (
        <img
          src={vendorDomainDetail.vendorLogo}
          alt={vendorDomainDetail.vendorName || "Vendor"}
          className="w-[80px] h-[80px] rounded-full object-cover bg-white"
        />
      );
    }
    return (
      <div className="w-[80px] h-[80px] flex items-center justify-center">
        <VendorIcon />
      </div>
    );
  };

  const onSubmitHandler = async (values: any, helpers?: FormikHelpers<any>) => {
    await validateOTPHandler(
      {
        ...values,
        ...(effectiveWorkspaceID ? { workspaceID: effectiveWorkspaceID } : {}),
      },
      {
        onSuccess: async () => {
          // noop
        },
        onError: async () => {
          helpers?.setFieldError("otp", " ");
        },
      }
    );
  };

  if (isPreparing) {
    return (
      <div
        className="flex flex-col bg-bgPrimary"
        style={{ minHeight: "calc(var(--vh, 1vh) * 100)" }}
      >
        <div className="w-full flex justify-start px-5 py-6 sm:py-8">
          <img src={Logo} alt="logo" className="h-[44px] rounded-md" />
        </div>
        <div className="flex-1 flex items-center justify-center px-5 pb-14">
          <LogisticsLoader progress={loaderProgress} mode={domainContext.mode} />
        </div>
      </div>
    );
  }

  if (invalidVendorDomain) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-bgPrimary p-6">
        <div className="max-w-md w-full bg-white border border-gray-200 rounded-lg p-6 text-center">
          <h1 className="text-xl font-bold text-gray-900">Invalid or inactive vendor domain</h1>
          <p className="text-sm text-gray-600 mt-2">
            Please contact support or use the correct vendor login link.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-bgPrimary" style={{ minHeight: "calc(var(--vh, 1vh) * 100)" }}>
      <div className="flex-grow px-5 py-6 sm:py-8 flex flex-col items-center">
        <div className="w-full flex justify-start mb-5">
          <img src={Logo} alt="logo" className="h-[44px] rounded-md" />
        </div>

        <div className="w-full flex flex-col items-center mt-8">
          <Formik
            initialValues={{ ...OtpFormik.initialValue(), hash: token }}
            validationSchema={OtpFormik.validationSchema}
            onSubmit={onSubmitHandler}
          >
            <Form className="relative flex flex-col gap-5 w-full max-w-[420px] bg-white border border-gray-300 rounded-md px-6 py-6">
              {domainContext.mode === "vendor" && (
                <div className="absolute -top-2 left-3 px-1 bg-bgPrimary text-[10px] tracking-[0.2em] text-gray-500">
                  Hyre x {vendorDomainDetail?.vendorName || "Vendor"}
                </div>
              )}

              <div className="absolute top-0 right-0 z-20 translate-x-[22%] -translate-y-[38%] rounded-full bg-white/85 p-[2px] [box-shadow:0_4px_10px_rgba(0,0,0,0.12),0_1px_3px_rgba(0,0,0,0.06)]">
                <div className="leading-none">{getOtpIcon()}</div>
              </div>

              <div className="text-left space-y-1.5 pr-14 sm:pr-20">
                <h1 className="text-[38px] leading-[1.05] font-bold text-gray-900">
                  Welcome to Hyre
                </h1>
                <p className="text-[16px] text-gray-500">Sign in to continue</p>
              </div>

              <div className="text-sm text-gray-600">
                We sent a one-time code to{" "}
                <span className="font-semibold text-gray-800">{email}</span>
              </div>

              <div className="flex flex-col gap-4">
                <div className="w-full px-1 [&_.ant-input-otp]:!flex [&_.ant-input-otp]:w-full [&_.ant-input-otp]:justify-between [&_.ant-input-otp]:gap-3 [&_.ant-input-otp]:flex-nowrap [&_.ant-input-otp-input-wrapper]:!flex-1 [&_.ant-input-otp-input-wrapper]:min-w-0 [&_.ant-input-otp-input]:!w-full [&_.ant-input-otp-input]:aspect-square [&_.ant-input-otp-input]:h-auto [&_.ant-input-otp-input]:max-h-[56px] [&_.ant-input-otp-input]:rounded-md">
                  <MyInput
                    autoFocus
                    inputType="otp"
                    otpLength={6}
                    isRequired
                    name="otp"
                    inputSize="small"
                  />
                </div>
                <MyButton htmlType="submit" name="Verify" />
              </div>

              <div className="text-center text-[13px] text-gray-500 pt-1">
                Want to signup with a different email?{" "}
                <span
                  className="font-semibold text-gray-700 underline cursor-pointer"
                  onClick={() =>
                    navigate({
                      pathname: PageLinks.auth.login,
                      search: `?${QueryNames.EMAIL}=${email}&${
                        QueryNames.USER_TYPE
                      }=${otpUserType}${
                        effectiveWorkspaceID
                          ? `&${QueryNames.WORKSPACE_ID}=${effectiveWorkspaceID}`
                          : ""
                      }`,
                    })
                  }
                >
                  Go back
                </span>
              </div>

              <FormListener />
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
}

function LogisticsLoader({
  progress,
  mode,
}: {
  progress: number;
  mode: "admin" | "app" | "vendor" | "unknown";
}) {
  const contextLabel =
    mode === "vendor"
      ? "Vendor Context"
      : mode === "admin"
        ? "Admin Context"
        : mode === "app"
          ? "User Context"
          : "Role Context";

  return (
    <div className="w-full max-w-[380px] bg-white border border-gray-200 rounded-xl p-5">
      <p className="text-sm text-gray-500">Preparing your secure login lane...</p>
      <div className="mt-4 relative h-3 rounded-full bg-gray-100 border border-gray-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#FA942E] via-[#F59E0B] to-[#111827] transition-all duration-300"
          style={{ width: `${Math.max(8, progress)}%` }}
        />
        <div
          className="absolute -top-4 text-base transition-all duration-300"
          style={{ left: `calc(${Math.max(8, progress)}% - 10px)` }}
        >
          🚚
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] text-gray-400">
        <span>Route Check</span>
        <span>{contextLabel}</span>
        <span>Ready</span>
      </div>
    </div>
  );
}

function FormListener() {
  const { values, submitForm, isValid, isSubmitting } = useFormikContext<any>();

  useEffect(() => {
    if (values?.otp?.length === 6 && isValid && !isSubmitting) {
      void submitForm();
    }
  }, [values?.otp, isValid, isSubmitting, submitForm]);

  return null;
}

export default OTPVerificationPage;
