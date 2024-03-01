import React from "react";
import { Route } from "react-router-dom";

import { AuthWrapper } from "components";
import {
  BusinessPermissionEnum,
  ParamsStringEnum,
  RoleTypeEnum,
} from "interfaces";

import {
  AssignmentDetailsPage,
  AssignmentPage,
  EditAssignmentPage,
} from "./pages";
import {
  AssignmentDetailsTab,
  AssignmentSubmissionTab,
  MyAssignmentTab,
} from "./tabs";
import { AssignmentContextProvider } from "./context";

function Index() {
  return (
    <Route path="/assignments" Component={AssignmentContextProvider}>
      <Route
        path={""}
        element={
          <AuthWrapper
            alsoFor={RoleTypeEnum.STUDENT}
            business_permission={BusinessPermissionEnum.ASSIGNMENT_VIEW}
          >
            <AssignmentPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`details/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            alsoFor={RoleTypeEnum.STUDENT}
            business_permission={BusinessPermissionEnum.ASSIGNMENT_VIEW}
          >
            <AssignmentDetailsPage />
          </AuthWrapper>
        }
      >
        <Route
          path={""}
          element={
            <AuthWrapper
              alsoFor={RoleTypeEnum.STUDENT}
              business_permission={BusinessPermissionEnum.ASSIGNMENT_VIEW}
            >
              <AssignmentDetailsTab />
            </AuthWrapper>
          }
        />{" "}
        <Route
          path={"submission"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.ASSIGNMENT_VIEW}
            >
              <AssignmentSubmissionTab />
            </AuthWrapper>
          }
        />
        <Route
          path={"my-work"}
          element={
            <AuthWrapper onlyFor={RoleTypeEnum.STUDENT}>
              <MyAssignmentTab />
            </AuthWrapper>
          }
        />
      </Route>
      <Route
        path={"create"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.ASSIGNMENT_CREATE}
          >
            <EditAssignmentPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.ASSIGNMENT_UPDATE}
          >
            <EditAssignmentPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
