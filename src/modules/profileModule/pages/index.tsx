import { lazy } from "react";

const ChangePasswordPage = lazy(() => import("./ChangePasswordPage"));
const ProfileDetailsPage = lazy(() => import("./ProfileDetailsPage"));
const UserPreferencePage = lazy(() => import("./UserPreferencePage"));

export { ChangePasswordPage, ProfileDetailsPage, UserPreferencePage };
