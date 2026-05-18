import React, { useContext, useEffect, useMemo, useState } from "react";
import { Form, Formik, FormikHelpers, useFormikContext } from "formik";
import { useNavigate, useSearchParams } from "react-router-dom";

import {
  AdminLoginIcon,
  MyButton,
  MyInput,
  MyLoader,
  NotFoundComponent,
  UserLoginIcon,
  ViewFile,
  VendorIcon,
} from "components";
import { AuthContext } from "../context";
import Logo from "assets/logo.jpg";
import { ApiUrl, PageLinks } from "constant";
import { QueryNames, UserType } from "interfaces";
import { OtpFormik } from "../helpers";
import { Api } from "services";
import { getSanitizedReturnUrl, resolveAuthMode, resolveVendorDomainSession } from "utils";
import { useHyreAnalytics } from "../../../hooks/useHyreAnalytics";

type VendorDomainDetail = {
  slug: string;
  loginSpace?: string;
  vendorId?: string;
  vendorName?: string;
  vendorLogo?: string;
};

interface OtpFormValues {
  hash: string;
  otp: string;
}

function OTPVerificationPage() {
  const authContext = useContext(AuthContext);
  const { getApi } = useMemo(() => Api(), []);
  const { trackAuthLoginFailed, trackAuthLoginSucceeded } = useHyreAnalytics();
  const [query] = useSearchParams();

  const email = (query.get(QueryNames.EMAIL) || "").replace(/\s/g, "+");
  const userType = query.get(QueryNames.USER_TYPE);
  const navigate = useNavigate();
  const queryUserType = query.get(QueryNames.USER_TYPE);
  const authMode = useMemo(() => resolveAuthMode({ queryUserType }), [queryUserType]);
  const domainContext = authMode.context;
  const shouldBlockAuthSurface = authMode.isInvalidHost;

  const token = decodeURIComponent(query.get(QueryNames.TOKEN) || "");
  const loginSpaceQuery = query.get(QueryNames.LOGIN_SPACE) || "";
  const queryReturnUrl = query.get(QueryNames.RETURN_URL);
  const sanitizedReturnUrl = getSanitizedReturnUrl(queryReturnUrl);

  const [vendorDomainDetail, setVendorDomainDetail] = useState<VendorDomainDetail | null>(null);
  const [invalidVendorDomain, setInvalidVendorDomain] = useState(false);
  const [isPreparing, setIsPreparing] = useState(domainContext.mode === "vendor");

  const otpUserType = authMode.userType as UserType;

  useEffect(() => {
    if (!authMode.isVendorMode) {
      setVendorDomainDetail(null);
      setInvalidVendorDomain(false);
      setIsPreparing(false);
      return;
    }

    if (!domainContext.slug) {
      setVendorDomainDetail(null);
      setInvalidVendorDomain(true);
      setIsPreparing(false);
      return;
    }

    let alive = true;

    const prepareUI = async () => {
      try {
        const resolved = await resolveVendorDomainSession(authMode, async (slug) => {
          const res = await getApi(ApiUrl.vendor.get_validateSlug(slug));
          return {
            exists: Boolean(res?.data?.exists),
            loginSpace: res?.data?.loginSpace,
            vendorId: res?.data?.vendorId,
            vendorName: res?.data?.vendorName,
            vendorLogo: res?.data?.vendorLogo,
          };
        });

        if (!alive) return;
        setVendorDomainDetail(resolved.detail as VendorDomainDetail | null);
        setInvalidVendorDomain(resolved.invalid);
        if (!authMode.isVendorMode) {
          setVendorDomainDetail(null);
          setInvalidVendorDomain(false);
        }
      } catch {
        if (!alive) return;
        setVendorDomainDetail(null);
        setInvalidVendorDomain(domainContext.mode === "vendor");
      } finally {
        if (!alive) return;
        setIsPreparing(false);
      }
    };

    void prepareUI();

    return () => {
      alive = false;
    };
  }, [authMode, domainContext.mode, domainContext.slug, getApi]);

  const effectiveLoginSpace = loginSpaceQuery || vendorDomainDetail?.loginSpace || "";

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
        <ViewFile
          name={[vendorDomainDetail.vendorLogo]}
          canPreview={false}
          className="w-[80px] h-[80px] min-w-[80px] min-h-[80px] max-w-[80px] max-h-[80px] rounded-full object-cover bg-white"
        />
      );
    }
    return (
      <div className="w-[80px] h-[80px] flex items-center justify-center">
        <VendorIcon />
      </div>
    );
  };

  const onSubmitHandler = async (values: OtpFormValues, helpers?: FormikHelpers<OtpFormValues>) => {
    await authContext.validateOTPHandler(
      {
        ...values,
        ...(effectiveLoginSpace ? { loginSpace: effectiveLoginSpace } : {}),
      },
      {
        onSuccess: async () => {
          trackAuthLoginSucceeded({ authMethod: "otp" });
          await Promise.resolve();
        },
        onError: async (error) => {
          trackAuthLoginFailed({
            authMethod: "otp",
            errorCode: error?.message || "otp_validation_failed",
          });
          helpers?.setFieldError("otp", " ");
          await Promise.resolve();
        },
      }
    );
  };

  if (isPreparing) {
    return <MyLoader />;
  }

  if (shouldBlockAuthSurface || invalidVendorDomain) {
    return <NotFoundComponent />;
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
            <Form className="relative flex flex-col gap-5 w-full max-w-[450px] bg-white border border-gray-300 rounded-md px-6 py-6">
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
                        effectiveLoginSpace
                          ? `&${QueryNames.LOGIN_SPACE}=${effectiveLoginSpace}`
                          : ""
                      }${
                        sanitizedReturnUrl
                          ? `&${QueryNames.RETURN_URL}=${encodeURIComponent(sanitizedReturnUrl)}`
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
