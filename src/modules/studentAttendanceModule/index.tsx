import React from "react";
import { Route } from "react-router-dom";

import { BusinessPermissionEnum, RoleTypeEnum } from "interfaces";
import { AuthWrapper } from "components";

import { EditAttendancePage, LeaveRequestPage } from "./pages";
import ContextProvider from "./context";
import { AddLeaveRequestModal } from "./modal";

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
            alsoFor={RoleTypeEnum.STUDENT}
            business_permission={BusinessPermissionEnum.LEAVE_REQUEST_VIEW}
          >
            <LeaveRequestPage />
          </AuthWrapper>
        }
      >
        <Route
          path={"request"}
          element={
            <AuthWrapper
              alsoFor={RoleTypeEnum.STUDENT}
              business_permission={BusinessPermissionEnum.LEAVE_REQUEST_CREATE}
            >
              <AddLeaveRequestModal />
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
