import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";

import { EditGradeExamPage, GradeExamPage } from "./pages";
import { DataContextProvider } from "./context";
import { AuthWrapper } from "components";

function Index() {
  return (
    <Route path="/examinations/grade-exam" Component={DataContextProvider}>
      <Route
        path={"create"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.GRADE_WISE_EXAM_CREATE}
          >
            <EditGradeExamPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.GRADE_WISE_EXAM_UPDATE}
          >
            <EditGradeExamPage />
          </AuthWrapper>
        }
      />{" "}
      <Route
        path={""}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.GRADE_WISE_EXAM_VIEW}
          >
            <GradeExamPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
