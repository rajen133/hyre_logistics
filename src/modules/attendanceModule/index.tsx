import React from "react";
import { Route } from "react-router-dom";

import { BusinessPermissionEnum, RoleTypeEnum } from "interfaces";
import { AuthWrapper } from "components";

import {
  EditAttendancePage,
  LeaveRequestPage,
  StudentAttendanceDetailsPage,
} from "./pages";
import ContextProvider from "./context";
import { AddLeaveRequestModal } from "./modal";

function Index() {
  return (
    <Route path="" Component={ContextProvider}>
      <Route
        path={"attendance"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.ATTENDANCE_UPDATE}
          >
            <EditAttendancePage />
          </AuthWrapper>
        }
      />{" "}
      <Route
        path={"attendance/student"}
        element={
          <AuthWrapper onlyFor={[RoleTypeEnum.STUDENT]}>
            <StudentAttendanceDetailsPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"leave-request/student"}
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
      <Route
        path={"leave-request/staff"}
        element={
          <AuthWrapper
            alsoFor={[
              RoleTypeEnum.TEACHER,
              RoleTypeEnum.STAFF,
              RoleTypeEnum.OTHER_STAFF,
            ]}
            business_permission={
              BusinessPermissionEnum.STAFF_LEAVE_REQUEST_VIEW
            }
          >
            <LeaveRequestPage isForStaff={true} />
          </AuthWrapper>
        }
      >
        <Route
          path={"request"}
          element={
            <AuthWrapper
              alsoFor={[
                RoleTypeEnum.TEACHER,
                RoleTypeEnum.STAFF,
                RoleTypeEnum.OTHER_STAFF,
              ]}
              business_permission={
                BusinessPermissionEnum.STAFF_LEAVE_REQUEST_CREATE
              }
            >
              <AddLeaveRequestModal isForStaff={true} />
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
