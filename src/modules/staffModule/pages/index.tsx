import { lazy } from "react";

const StaffPage = lazy(() => import("./StaffPage"));
const EditStaffPage = lazy(() => import("./EditStaffPage"));
const StaffDetailsPage = lazy(() => import("./StaffDetailsPage"));
const TeachingDetailsPage = lazy(() => import("./TeachingDetailsPage"));
const ImportStaffDetailsPage = lazy(() => import("./ImportStaffDetailsPage"));
const AssignStaffRolePage = lazy(() => import("./AssignStaffRolePage"));
const StaffTeachingDetailsPage = lazy(
  () => import("./StaffTeachingDetailsPage"),
);

export {
  EditStaffPage,
  StaffPage,
  StaffDetailsPage,
  AssignStaffRolePage,
  ImportStaffDetailsPage,
  TeachingDetailsPage,
  StaffTeachingDetailsPage,
};
