import { lazy } from "react";

const EditUserLevelPage = lazy(() => import("./EditUserLevelPage"));
const UserLevelPage = lazy(() => import("./UserLevelPage"));
const AssignPermissionPage = lazy(() => import("./AssignPermissionPage"));
const StudentAttributeManagementPage = lazy(
  () => import("./StudentAttributeManagementPage"),
);

export {
  EditUserLevelPage,
  UserLevelPage,
  AssignPermissionPage,
  StudentAttributeManagementPage,
};
