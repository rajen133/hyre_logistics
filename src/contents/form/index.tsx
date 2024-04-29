import { lazy } from "react";

const AD_BSForm = lazy(() => import("./AD_BSForm"));
const GradeGroupForm = lazy(() => import("./GradeGroupForm"));
const ChangePasswordForm = lazy(() => import("./ChangePasswordForm"));

export { AD_BSForm, GradeGroupForm, ChangePasswordForm };
