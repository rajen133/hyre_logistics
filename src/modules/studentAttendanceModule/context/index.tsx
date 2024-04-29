import { lazy } from "react";

const AttendanceContextProvider = lazy(() => import("./AttendanceDataContext"));
const LeaveRequestContextProvider = lazy(() => import("./LeaveRequestContext"));

import { AttendanceDataContext } from "./AttendanceDataContext";
import { LeaveRequestContext } from "./LeaveRequestContext";
import { Outlet } from "react-router-dom";

export default function ContextProvider() {
  return (
    <LeaveRequestContextProvider>
      <AttendanceContextProvider>
        <Outlet />
      </AttendanceContextProvider>
    </LeaveRequestContextProvider>
  );
}
export { LeaveRequestContext, AttendanceDataContext };
