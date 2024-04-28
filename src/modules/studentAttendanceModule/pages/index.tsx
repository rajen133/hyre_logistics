import { lazy } from "react";

const EditAttendancePage = lazy(() => import("./EditAttendancePage"));
const LeaveRequestPage = lazy(() => import("./LeaveRequestPage"));

export { EditAttendancePage, LeaveRequestPage };
