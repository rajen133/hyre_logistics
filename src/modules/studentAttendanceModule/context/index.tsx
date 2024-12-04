import AttendanceContextProvider, {
  AttendanceDataContext,
} from "./AttendanceDataContext";

import { Outlet } from "react-router-dom";

export default function ContextProvider() {
  return (
    <AttendanceContextProvider>
      <Outlet />
    </AttendanceContextProvider>
  );
}
export { AttendanceDataContext };
