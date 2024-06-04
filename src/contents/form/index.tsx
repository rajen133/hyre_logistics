import { lazy } from "react";

const AD_BSForm = lazy(() => import("./AD_BSForm"));
const GradeGroupForm = lazy(() => import("./GradeGroupForm"));
const ChangePasswordForm = lazy(() => import("./ChangePasswordForm"));
const DateRangeFilterForm = lazy(() => import("./DateRangeFilterForm"));

export { AD_BSForm, GradeGroupForm, ChangePasswordForm, DateRangeFilterForm };
