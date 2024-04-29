import { lazy } from "react";

const LoginPage = lazy(() => import("./LoginPage"));
const ForgotPasswordPage = lazy(() => import("./ForgotPasswordPage"));

export { LoginPage, ForgotPasswordPage };
