import React from "react";
import { Route } from "react-router-dom";

import { ParamsStringEnum, PermissionEnum } from "interfaces";

import { EditSubjectPage, SubjectPage } from "./pages";
import { SubjectContextProvider } from "./context";
import { AuthWrapper } from "components";
function Index() {
  return (
    <Route path="/setup/subjects" Component={SubjectContextProvider}>
      <Route
        path={"create"}
        element={
          <AuthWrapper permission={PermissionEnum.STUDENT_VIEW}>
            <EditSubjectPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper permission={PermissionEnum.STUDENT_VIEW}>
            <EditSubjectPage />
          </AuthWrapper>
        }
      />
      <Route
        path={""}
        element={
          <AuthWrapper permission={PermissionEnum.STUDENT_VIEW}>
            <SubjectPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
