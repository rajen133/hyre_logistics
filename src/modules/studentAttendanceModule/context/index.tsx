import AttendanceContextProvider, {
  AttendanceDataContext,
} from "./AttendanceDataContext";
import LeaveRequestContextProvider, {
  LeaveRequestContext,
} from "./LeaveRequestContext";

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
