import React from "react";
import { Route } from "react-router-dom";

import { BusinessPermissionEnum } from "interfaces";
import { AuthWrapper } from "components";

import { EditAttendancePage, LeaveRequestPage } from "./pages";
import ContextProvider from "./context";

function Index() {
  return (
    <Route path="/students" Component={ContextProvider}>
      <Route
        path={"attendance"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.ATTENDANCE_UPDATE}
          >
            <EditAttendancePage />
          </AuthWrapper>
        }
      />
      <Route
        path={"leave-request"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.LEAVE_REQUEST_VIEW}
          >
            <LeaveRequestPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
