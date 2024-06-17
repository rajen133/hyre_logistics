import AttendanceContextProvider, {
  AttendanceDataContext,
} from "./AttendanceDataContext";
import StudentLeaveRequestContextProvider, {
  StudentLeaveRequestContext,
} from "./StudentLeaveRequestContext";
import StaffLeaveRequestContextProvider, {
  StaffLeaveRequestContext,
} from "./StaffLeaveRequestContext";

import { Outlet } from "react-router-dom";

export default function ContextProvider() {
  return (
    <StudentLeaveRequestContextProvider>
      <AttendanceContextProvider>
        <StaffLeaveRequestContextProvider>
          <Outlet />
        </StaffLeaveRequestContextProvider>
      </AttendanceContextProvider>
    </StudentLeaveRequestContextProvider>
  );
}
export {
  StaffLeaveRequestContext,
  StudentLeaveRequestContext,
  AttendanceDataContext,
};
