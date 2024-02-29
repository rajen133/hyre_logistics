import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";
import { AuthWrapper } from "components";

import { EditExamPage, ExamPage } from "./pages";
import { DataContextProvider } from "./context";
function Index() {
  return (
    <Route path="/examinations/exams" Component={DataContextProvider}>
      <Route
        path={"create"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.EXAMINATION_CREATE}
          >
            <EditExamPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.EXAMINATION_UPDATE}
          >
            <EditExamPage />
          </AuthWrapper>
        }
      />
      <Route
        path={""}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.EXAMINATION_VIEW}
          >
            <ExamPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
