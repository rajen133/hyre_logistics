import { lazy } from "react";

const EditAttendancePage = lazy(() => import("./EditAttendancePage"));
const LeaveRequestPage = lazy(() => import("./LeaveRequestPage"));
const StudentAttendanceDetailsPage = lazy(
  () => import("./StudentAttendanceDetailsPage"),
);

export { EditAttendancePage, LeaveRequestPage, StudentAttendanceDetailsPage };
