import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum, PermissionEnum } from "interfaces";
import { AuthWrapper } from "components";

import { AssignmentPage, EditAssignmentPage } from "./pages";
import { YearContextProvider } from "./context";

function Index() {
  return (
    <Route path="/assignments" Component={YearContextProvider}>
      <Route
        path={""}
        element={
          <AuthWrapper permission={PermissionEnum.ASSIGNMENT_VIEW}>
            <AssignmentPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"create"}
        element={
          <AuthWrapper permission={PermissionEnum.ASSIGNMENT_CREATE}>
            <EditAssignmentPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper permission={PermissionEnum.ASSIGNMENT_UPDATE}>
            <EditAssignmentPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
