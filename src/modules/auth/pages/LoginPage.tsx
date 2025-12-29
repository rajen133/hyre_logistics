import React, { useContext, useEffect, useState } from "react";
import { MyButton, MyInput, PageHelmet } from "components";
import { Form, Formik } from "formik";
import { AppIconType, QueryNames, UserType } from "interfaces";
import { AuthContext } from "../context";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PageLinks } from "constant";
import * as yup from "yup";
import Logo from "assets/logo.jpg";
import { getIconsHandler } from "utils";

function LoginPage() {
  const { loginHandler, googleSignInHandler } = useContext(AuthContext);
  const navigate = useNavigate();
  const [query] = useSearchParams();
  const queryEmail = query.get(QueryNames.EMAIL) || "";

  const initialType = (() => {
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
  const UserIcon = getIconsHandler(AppIconType.USER);

  const onSubmitHandler = async (values: any) => {
    if (values?.signWithGoogle) {
      await googleSignInHandler(values, {});
    } else {
      await loginHandler(values, {
        onSuccess: async (res: any) => {
          navigate({
            pathname: PageLinks.auth.loginOtpVerification,
            search: `?${QueryNames.EMAIL}=${res?.email}&${
              QueryNames.USER_TYPE
            }=${values?.userType}&${QueryNames.TOKEN}=${encodeURIComponent(
              res?.hash,
            )}`,
          });
        },
      });
    }
  };

  // iOS safe height fix
  useEffect(() => {
    const setVh = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty("--vh", `${vh}px`);
    };
    setVh();
    window.addEventListener("resize", setVh);
    return () => window.removeEventListener("resize", setVh);
  }, []);

  return (
    <>
      <PageHelmet title="Login Page" />
      <div
        className="flex flex-col bg-bgPrimary"
        style={{ minHeight: "calc(var(--vh, 1vh) * 100)" }}
      >
        {/* Top Content */}
        <div className="flex-grow p-6 flex flex-col items-center">
          {/* Logo */}
          <div className="w-full flex justify-start mb-6">
            <img src={Logo} alt="logo" className="h-[50px] rounded-md" />
          </div>

          {/* Role Selector */}
          <div className="w-full max-w-md mb-6 relative">
            <div className="flex justify-between items-center gap-2 bg-gray-100 p-2 rounded-full relative overflow-hidden">
              {/* Animated White Selector */}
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

          {/* Form */}
          <div className="w-full flex flex-col items-center">
            <Formik
              enableReinitialize
              initialValues={{
                userType: userType,
                email: queryEmail,
                signWithGoogle: false,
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
              {({ values, setFieldValue, handleSubmit }) => (
                <Form className="flex flex-col gap-6 w-full max-w-md bg-white sm:border border-gray-200 rounded-lg p-6">
                  {/* Headings */}
                  <div className="text-center sm:text-left space-y-2">
                    <h1 className="text-2xl font-bold text-gray-900">
                      Welcome to Hyre
                    </h1>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      Sign in to continue
                    </p>
                  </div>

                  {/* Inputs */}
                  <div className="flex flex-col gap-5">
                    <MyInput
                      autoFocus
                      // label="Email"
                      placeholder="Enter your email address"
                      name="email"
                    />

                    {/* Buttons */}
                    <div className="flex flex-col gap-2">
                      <MyButton htmlType="submit" name="Get Started" />
                      <div className="text-center text-sm text-gray-500">
                        OR
                      </div>
                      <MyButton
                        iconType={AppIconType.GOOGLE}
                        onClick={async () => {
                          await setFieldValue("signWithGoogle", true);
                          handleSubmit();
                        }}
                        variant="outlined"
                        name="Continue with Google"
                      />
                    </div>

                    {/* Terms */}
                    <div className="text-center text-sm text-gray-500">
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
    </>
  );
}

export default LoginPage;
