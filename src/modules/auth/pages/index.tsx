import { lazy } from "react";

const LoginPage = lazy(() => import("./LoginPage"));
const OTPVerificationPage = lazy(() => import("./OTPVerificationPage"));
const GoogleVerifyPage = lazy(() => import("./GoogleVerifyPage"));
const GoogleLoginFailed = lazy(() => import("./GoogleLoginFailed"));

export { LoginPage, OTPVerificationPage, GoogleVerifyPage, GoogleLoginFailed };
