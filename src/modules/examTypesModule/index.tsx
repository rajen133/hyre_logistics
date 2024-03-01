import React from "react";
import { Route } from "react-router-dom";

import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";
import { AuthWrapper } from "components";

import { EditExamTypePage, ExamTypePage } from "./pages";
import { DataContextProvider } from "./context";
function Index() {
  return (
    <Route path="/examinations/exam-types" Component={DataContextProvider}>
      <Route
        path={"create"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.EXAM_TYPE_CREATE}
          >
            <EditExamTypePage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.EXAM_TYPE_UPDATE}
          >
            <EditExamTypePage />
          </AuthWrapper>
        }
      />
      <Route
        path={""}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.EXAM_TYPE_VIEW}
          >
            <ExamTypePage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
