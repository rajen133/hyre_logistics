import React from "react";
import { Route } from "react-router-dom";

import { AuthWrapper } from "components";
import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";

import {
  AssignmentPage,
  EditAssignmentPage,
  AssignmentDetailsPage,
} from "./pages";
import { AssignmentDetailsTab, AssignmentSubmissionTab } from "./tabs";
import { AssignmentContextProvider } from "./context";

function Index() {
  return (
    <Route path="/assignments" Component={AssignmentContextProvider}>
      <Route
        path={""}
        element={
          <AuthWrapper permission={BusinessPermissionEnum.ASSIGNMENT_VIEW}>
            <AssignmentPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`details/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper permission={BusinessPermissionEnum.ASSIGNMENT_VIEW}>
            <AssignmentDetailsPage />
          </AuthWrapper>
        }
      >
        <Route
          path={""}
          element={
            <AuthWrapper permission={BusinessPermissionEnum.ASSIGNMENT_VIEW}>
              <AssignmentDetailsTab />
            </AuthWrapper>
          }
        />{" "}
        <Route
          path={"submission"}
          element={
            <AuthWrapper permission={BusinessPermissionEnum.ASSIGNMENT_VIEW}>
              <AssignmentSubmissionTab />
            </AuthWrapper>
          }
        />
      </Route>
      <Route
        path={"create"}
        element={
          <AuthWrapper permission={BusinessPermissionEnum.ASSIGNMENT_CREATE}>
            <EditAssignmentPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper permission={BusinessPermissionEnum.ASSIGNMENT_UPDATE}>
            <EditAssignmentPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
