import React, { useContext, useEffect, useMemo, useState } from "react";
import {
  AdminLoginIcon,
  MyButton,
  MyInput,
  NotFoundComponent,
  UserLoginIcon,
  ViewFile,
  VendorIcon,
} from "components";
import { Form, Formik } from "formik";
import { QueryNames, UserType } from "interfaces";
import { AuthContext } from "../context";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ApiUrl, PageLinks } from "constant";
import * as yup from "yup";
import Logo from "assets/logo.jpg";
import {
  getSanitizedReturnUrl,
  clearVendorDomainSession,
  resolveVendorDomainSession,
  resolveAuthMode,
} from "utils";
import { Api } from "services";
import { useHyreAnalytics } from "../../../hooks/useHyreAnalytics";
import FormikValidationAnalytics from "../../../components/analytics/FormikValidationAnalytics";

type VendorDomainDetail = {
  slug: string;
  loginSpace?: string;
  vendorId?: string;
  vendorName?: string;
  vendorLogo?: string;
};

interface LoginFormValues {
  userType: UserType;
  email: string;
  signWithGoogle: boolean;
  loginSpace?: string;
}

interface RequestOtpResponseData {
  email?: string;
  hash?: string;
}

function LoginPage() {
  const authContext = useContext(AuthContext);
  const { getApi } = useMemo(() => Api(), []);
  const { trackAuthLoginFailed, trackAuthLoginStarted, trackCtaClicked, trackFormSubmitted } =
    useHyreAnalytics();
  const navigate = useNavigate();
  const [query] = useSearchParams();
  const queryEmail = query.get(QueryNames.EMAIL) || "";
  const queryUserType = query.get(QueryNames.USER_TYPE);
  const queryReturnUrl = query.get(QueryNames.RETURN_URL);
  const authMode = useMemo(() => resolveAuthMode({ queryUserType }), [queryUserType]);
  const domainContext = authMode.context;
  const shouldBlockAuthSurface = authMode.isInvalidHost;

  const [isVendorLoading, setVendorLoading] = useState(domainContext.mode === "vendor");
  const [invalidVendorDomain, setInvalidVendorDomain] = useState(false);
  const [vendorDomainDetail, setVendorDomainDetail] = useState<VendorDomainDetail | null>(null);

  const [userType, setUserType] = useState<UserType>(authMode.userType as UserType);

  const TermsUrl = import.meta.env.VITE_TERMS_CONDITION_URL || "";
  const shouldShowRoleSelector = authMode.shouldShowRoleSelector;
  const shouldShowVendorLogo = domainContext.mode === "vendor" && !!vendorDomainDetail?.vendorLogo;
  const roleOptions = useMemo(() => {
    if (domainContext.mode === "app") {
      return [
        { type: UserType.USER, label: "User", icon: "👤" },
        {
          type: UserType.INTERNATIONAL_CARGO_VENDOR,
          label: "Courier",
          icon: "🚚",
        },
      ];
    }

    return [
      { type: UserType.USER, label: "User", icon: "👤" },
      {
        type: UserType.INTERNATIONAL_CARGO_VENDOR,
        label: "Courier",
        icon: "🚚",
      },
      { type: UserType.HYRE, label: "Admin", icon: "🛠" },
    ];
  }, [domainContext.mode]);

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
        <ViewFile
          name={[vendorDomainDetail?.vendorLogo || ""]}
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

  const onSubmitHandler = async (values: LoginFormValues) => {
    const authMethod = values?.signWithGoogle ? "google" : "otp";
    const sanitizedReturnUrl = getSanitizedReturnUrl(queryReturnUrl);

    trackFormSubmitted({ formName: "login" });
    trackAuthLoginStarted({ authMethod });

    const payload = {
      ...values,
      ...(domainContext.mode === "vendor"
        ? {
            loginSpace: vendorDomainDetail?.loginSpace,
          }
        : {}),
    };

    if (values?.signWithGoogle) {
      await authContext.googleSignInHandler(
        {
          ...payload,
          ...(sanitizedReturnUrl ? { returnUrl: sanitizedReturnUrl } : {}),
        },
        {
          onError: async (error) => {
            trackAuthLoginFailed({
              authMethod,
              errorCode: error?.message || "google_login_init_failed",
            });
            await Promise.resolve();
          },
        }
      );
    } else {
      await authContext.loginHandler(payload, {
        onSuccess: async (res: RequestOtpResponseData) => {
          const loginSpaceQuery =
            domainContext.mode === "vendor" && payload.loginSpace
              ? `&${QueryNames.LOGIN_SPACE}=${payload.loginSpace}`
              : "";
          const returnUrlQuery = sanitizedReturnUrl
            ? `&${QueryNames.RETURN_URL}=${encodeURIComponent(sanitizedReturnUrl)}`
            : "";

          navigate({
            pathname: PageLinks.auth.loginOtpVerification,
            search: `?${QueryNames.EMAIL}=${res?.email}&${
              QueryNames.USER_TYPE
            }=${values?.userType}&${QueryNames.TOKEN}=${encodeURIComponent(
              res?.hash
            )}${loginSpaceQuery}${returnUrlQuery}`,
          });
          await Promise.resolve();
        },
        onError: async (error) => {
          trackAuthLoginFailed({
            authMethod,
            errorCode: error?.message || "otp_request_failed",
          });
          await Promise.resolve();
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
      setInvalidVendorDomain(false);
      setUserType(UserType.HYRE);
      setVendorLoading(false);
      return;
    }
    if (domainContext.mode === "app") {
      clearVendorDomainSession();
      setVendorDomainDetail(null);
      setInvalidVendorDomain(false);
      setUserType(UserType.USER);
      setVendorLoading(false);
      return;
    }
    if (domainContext.mode !== "vendor" || !domainContext.slug) {
      clearVendorDomainSession();
      setVendorDomainDetail(null);
      setInvalidVendorDomain(false);
      setVendorLoading(false);
      return;
    }

    void (async () => {
      try {
        setVendorLoading(true);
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

        setVendorDomainDetail(resolved.detail as VendorDomainDetail | null);
        setInvalidVendorDomain(resolved.invalid);
        if (resolved.detail) {
          setUserType(UserType.INTERNATIONAL_CARGO_VENDOR);
        }
      } catch {
        clearVendorDomainSession();
        setVendorDomainDetail(null);
        setInvalidVendorDomain(true);
      } finally {
        setVendorLoading(false);
      }
    })();
  }, [authMode, domainContext.mode, domainContext.slug, getApi]);

  if (isVendorLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-bgPrimary">
        <div className="text-sm text-gray-600">Validating vendor domain...</div>
      </div>
    );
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

        {shouldShowRoleSelector && (
          <div className="w-full max-w-[450px] mb-5 relative">
            <div className="flex justify-between items-center gap-2 bg-gray-100 p-2 rounded-full relative overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full rounded-full bg-white shadow-sm transition-transform duration-300 ease-in-out"
                style={{
                  width: `${100 / roleOptions.length}%`,
                  transform: `translateX(${
                    Math.max(
                      roleOptions.findIndex((role) => role.type === userType),
                      0
                    ) * 100
                  }%)`,
                }}
              />
              {roleOptions.map((role) => {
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
              loginSpace: vendorDomainDetail?.loginSpace,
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
            {({ setFieldValue, handleSubmit, isSubmitting, values }) => (
              <Form className="relative flex flex-col gap-5 w-full max-w-[450px] bg-white border border-gray-300 rounded-md px-4 py-5">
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
                  <FormikValidationAnalytics formName="login" />
                  <MyInput autoFocus placeholder="Enter your email address" name="email" />

                  <div className="flex flex-col gap-2">
                    <MyButton
                      htmlType="submit"
                      name={
                        isSubmitting && !values?.signWithGoogle
                          ? "Getting started..."
                          : "Get Started"
                      }
                      loading={isSubmitting && !values?.signWithGoogle}
                      disabled={isSubmitting}
                    />
                    <div className="text-center text-sm text-gray-500">OR</div>
                    <MyButton
                      onClick={async () => {
                        trackCtaClicked({
                          ctaName: "continue_with_google",
                          ctaLocation: "login",
                        });
                        await setFieldValue("signWithGoogle", true);
                        handleSubmit();
                      }}
                      variant="outlined"
                      name={
                        isSubmitting && values?.signWithGoogle
                          ? "Continuing..."
                          : "Continue with Google"
                      }
                      loading={isSubmitting && values?.signWithGoogle}
                      disabled={isSubmitting}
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
