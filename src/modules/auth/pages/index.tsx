import { lazy } from "react";

const LoginPage = lazy(() => import("./LoginPage"));
const OTPVerificationPage = lazy(() => import("./OTPVerificationPage"));

export { LoginPage, OTPVerificationPage };
