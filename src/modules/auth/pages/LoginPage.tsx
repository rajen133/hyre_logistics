import React, { useContext, useEffect, useMemo, useState } from "react";
import { AdminLoginIcon, MyButton, MyInput, UserLoginIcon, VendorIcon } from "components";
import { Form, Formik } from "formik";
import { QueryNames, UserType } from "interfaces";
import { AuthContext } from "../context";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ApiUrl, PageLinks } from "constant";
import * as yup from "yup";
import Logo from "assets/logo.jpg";
import {
  clearVendorDomainSession,
  getDomainHostContext,
  getVendorDomainSession,
  setVendorDomainSession,
} from "utils";
import { Api } from "services";

type VendorDomainDetail = {
  slug: string;
  workspaceID?: string;
  vendorName?: string;
  vendorLogo?: string;
};

function LoginPage() {
  const { loginHandler, googleSignInHandler } = useContext(AuthContext);
  const { getApi } = useMemo(() => Api(), []);
  const navigate = useNavigate();
  const [query] = useSearchParams();
  const queryEmail = query.get(QueryNames.EMAIL) || "";
  const domainContext = useMemo(() => getDomainHostContext(), []);

  const [isVendorLoading, setVendorLoading] = useState(domainContext.mode === "vendor");
  const [invalidVendorDomain, setInvalidVendorDomain] = useState(false);
  const [vendorDomainDetail, setVendorDomainDetail] = useState<VendorDomainDetail | null>(null);

  const initialType = (() => {
    if (domainContext.mode === "admin") return UserType.HYRE;
    if (domainContext.mode === "vendor") return UserType.INTERNATIONAL_CARGO_VENDOR;
    if (domainContext.mode === "app") return UserType.USER;

    const t = query.get(QueryNames.USER_TYPE);
    switch (t) {
      case UserType.HYRE:
      case UserType.INTERNATIONAL_CARGO_VENDOR:
        return t;
      default:
        return UserType.USER;
    }
  })();

  const [userType, setUserType] = useState<UserType>(initialType);

  const TermsUrl = import.meta.env.VITE_TERMS_CONDITION_URL || "";
  const isRoleLocked = domainContext.mode === "admin" || domainContext.mode === "app";
  const shouldShowRoleSelector = !isRoleLocked && domainContext.mode !== "vendor";
  const shouldShowVendorLogo = domainContext.mode === "vendor" && !!vendorDomainDetail?.vendorLogo;

  const getLoginIcon = () => {
    if (userType === UserType.HYRE) {
      return (
        <div className="w-[80px] h-[80px] flex items-center justify-center">
          <AdminLoginIcon />
        </div>
      );
    }
    if (userType === UserType.USER) {
      return (
        <div className="w-[80px] h-[80px] flex items-center justify-center">
          <UserLoginIcon />
        </div>
      );
    }
    if (shouldShowVendorLogo) {
      return (
        <img
          src={vendorDomainDetail?.vendorLogo}
          alt={vendorDomainDetail?.vendorName || "Vendor"}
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

  const onSubmitHandler = async (values: any) => {
    const payload = {
      ...values,
      ...(domainContext.mode === "vendor"
        ? {
            workspaceID: vendorDomainDetail?.workspaceID,
          }
        : {}),
    };

    if (values?.signWithGoogle) {
      await googleSignInHandler(payload, {});
    } else {
      await loginHandler(payload, {
        onSuccess: async (res: any) => {
          const workspaceQuery =
            domainContext.mode === "vendor" && payload.workspaceID
              ? `&${QueryNames.WORKSPACE_ID}=${payload.workspaceID}`
              : "";

          navigate({
            pathname: PageLinks.auth.loginOtpVerification,
            search: `?${QueryNames.EMAIL}=${res?.email}&${
              QueryNames.USER_TYPE
            }=${values?.userType}&${QueryNames.TOKEN}=${encodeURIComponent(
              res?.hash
            )}${workspaceQuery}`,
          });
        },
      });
    }
  };

  useEffect(() => {
    const setVh = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty("--vh", `${vh}px`);
    };
    setVh();
    window.addEventListener("resize", setVh);
    return () => window.removeEventListener("resize", setVh);
  }, []);

  useEffect(() => {
    if (domainContext.mode === "admin") {
      clearVendorDomainSession();
      setVendorDomainDetail(null);
      setUserType(UserType.HYRE);
      setVendorLoading(false);
      return;
    }
    if (domainContext.mode === "app") {
      clearVendorDomainSession();
      setVendorDomainDetail(null);
      setUserType(UserType.USER);
      setVendorLoading(false);
      return;
    }
    if (domainContext.mode !== "vendor" || !domainContext.slug) {
      clearVendorDomainSession();
      setVendorDomainDetail(null);
      setVendorLoading(false);
      return;
    }

    (async () => {
      try {
        setVendorLoading(true);
        const cachedDetail = getVendorDomainSession();
        if (cachedDetail?.slug === domainContext.slug) {
          setVendorDomainDetail(cachedDetail);
          setInvalidVendorDomain(false);
          setUserType(UserType.INTERNATIONAL_CARGO_VENDOR);
          return;
        }

        const res = await getApi(ApiUrl.vendor.get_validateSlug(domainContext.slug));
        if (!res?.data?.exists) {
          clearVendorDomainSession();
          navigate("/404", { replace: true });
          return;
        }

        const detail: VendorDomainDetail = {
          slug: domainContext.slug,
          workspaceID: res?.data?.workspaceId,
          vendorName: res?.data?.vendorName,
          vendorLogo: res?.data?.vendorLogo,
        };
        setVendorDomainDetail(detail);
        setVendorDomainSession(detail);
        setInvalidVendorDomain(false);
        setUserType(UserType.INTERNATIONAL_CARGO_VENDOR);
      } catch {
        clearVendorDomainSession();
        navigate("/404", { replace: true });
      } finally {
        setVendorLoading(false);
      }
    })();
  }, [domainContext.mode, domainContext.slug, getApi, navigate]);

  if (isVendorLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-bgPrimary">
        <div className="text-sm text-gray-600">Validating vendor domain...</div>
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

        {shouldShowRoleSelector && (
          <div className="w-full max-w-[360px] mb-5 relative">
            <div className="flex justify-between items-center gap-2 bg-gray-100 p-2 rounded-full relative overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full w-1/3 bg-white rounded-full shadow-sm transition-transform duration-300 ease-in-out"
                style={{
                  transform: `translateX(${
                    userType === UserType.USER
                      ? "0%"
                      : userType === UserType.INTERNATIONAL_CARGO_VENDOR
                        ? "100%"
                        : "200%"
                  })`,
                }}
              />
              {[
                { type: UserType.USER, label: "User", icon: "👤" },
                {
                  type: UserType.INTERNATIONAL_CARGO_VENDOR,
                  label: "Courier",
                  icon: "🚚",
                },
                { type: UserType.HYRE, label: "Admin", icon: "🛠" },
              ].map((role) => {
                const isActive = userType === role.type;
                return (
                  <div
                    key={role.type}
                    onClick={() => setUserType(role.type)}
                    className={`flex-1 text-center text-sm px-1 py-1 rounded-full cursor-pointer transition-all font-medium relative z-10 ${
                      isActive ? "text-black" : "text-gray-600"
                    }`}
                  >
                    <span className="mr-1">{role.icon}</span>
                    {role.label}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="w-full flex flex-col items-center">
          <Formik
            enableReinitialize
            initialValues={{
              userType: userType,
              email: queryEmail,
              signWithGoogle: false,
              workspaceID: vendorDomainDetail?.workspaceID,
            }}
            validationSchema={yup.object().shape({
              userType: yup.string().required(" "),
              email: yup.string().when("signWithGoogle", {
                is: false,
                then: (schema) => schema.trim().email(" ").required(" "),
                otherwise: (schema) => schema.notRequired(),
              }),
            })}
            onSubmit={onSubmitHandler}
          >
            {({ setFieldValue, handleSubmit }) => (
              <Form className="relative flex flex-col gap-5 w-full max-w-[360px] bg-white border border-gray-300 rounded-md px-4 py-5">
                {domainContext.mode === "vendor" && (
                  <div className="absolute -top-2 left-3 px-1 bg-bgPrimary text-[10px] tracking-[0.2em] text-gray-500">
                    Hyre x {vendorDomainDetail?.vendorName || "Vendor"}
                  </div>
                )}
                <div className="absolute top-0 right-0 z-20 translate-x-[22%] -translate-y-[38%] rounded-full bg-white/85 p-[2px] [box-shadow:0_4px_10px_rgba(0,0,0,0.12),0_1px_3px_rgba(0,0,0,0.06)]">
                  <div className="leading-none">{getLoginIcon()}</div>
                </div>
                <div className="text-left space-y-1.5 pr-14 sm:pr-20">
                  <h1 className="text-[38px] leading-[1.05] font-bold text-gray-900">
                    Welcome to Hyre
                  </h1>
                  <p className="text-[16px] text-gray-500">Sign in to continue</p>
                </div>

                <div className="flex flex-col gap-4">
                  <MyInput autoFocus placeholder="Enter your email address" name="email" />

                  <div className="flex flex-col gap-2">
                    <MyButton htmlType="submit" name="Get Started" />
                    <div className="text-center text-sm text-gray-500">OR</div>
                    <MyButton
                      onClick={async () => {
                        await setFieldValue("signWithGoogle", true);
                        handleSubmit();
                      }}
                      variant="outlined"
                      name="Continue with Google"
                    />
                  </div>

                  <div className="text-center text-[13px] text-gray-500 pt-1">
                    By signing up you agree to the{" "}
                    <a
                      href={TermsUrl}
                      target="_blank"
                      className="underline cursor-pointer"
                      rel="noopener noreferrer"
                    >
                      Terms and Conditions
                    </a>
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
