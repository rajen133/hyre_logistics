import { lazy } from "react";

const LoginPage = lazy(() => import("./LoginPage"));
const OTPVerificationPage = lazy(() => import("./OTPVerificationPage"));
const GoogleVerifyPage = lazy(() => import("./GoogleVerifyPage"));

export { LoginPage, OTPVerificationPage, GoogleVerifyPage };
