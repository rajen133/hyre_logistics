import React from "react";
import { Route } from "react-router-dom";

import {
  BusinessPermissionEnum,
  ParamsStringEnum,
  RoleTypeEnum,
} from "interfaces";
import { AuthWrapper } from "components";

import {
  EditAttendancePage,
  LeaveRequestPage,
  StudentAttendanceDetailsPage,
} from "./pages";
import ContextProvider from "./context";
import { StudentLeaveRequestModal, StaffLeaveRequestModal } from "./modal";
import { LeaveRequestDetailsModal } from "contents";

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
              <StudentLeaveRequestModal />
            </AuthWrapper>
          }
        />
        <Route
          path={`details/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              alsoFor={RoleTypeEnum.STUDENT}
              business_permission={BusinessPermissionEnum.LEAVE_REQUEST_CREATE}
            >
              <LeaveRequestDetailsModal isForStaff={false} />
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
              <StaffLeaveRequestModal />
            </AuthWrapper>
          }
        />
        <Route
          path={`details/:${ParamsStringEnum.ID}`}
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
              <LeaveRequestDetailsModal isForStaff />
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
