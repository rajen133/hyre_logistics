import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";

import {
  EditGradeExamPage,
  GradeExamPage,
  GradeExamDetailsPage,
} from "./pages";
import { DataContextProvider } from "./context";
import { AuthWrapper } from "../../components";

function Index() {
  return (
    <Route path="/examinations/grade-exam" Component={DataContextProvider}>
      <Route
        path={"create"}
        element={
          <AuthWrapper
            permission={BusinessPermissionEnum.GRADE_WISE_EXAM_CREATE}
          >
            <EditGradeExamPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            permission={BusinessPermissionEnum.GRADE_WISE_EXAM_UPDATE}
          >
            <EditGradeExamPage />
          </AuthWrapper>
        }
      />{" "}
      <Route
        path={`details/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper permission={BusinessPermissionEnum.GRADE_WISE_EXAM_VIEW}>
            <GradeExamDetailsPage />
          </AuthWrapper>
        }
      />
      <Route
        path={""}
        element={
          <AuthWrapper permission={BusinessPermissionEnum.GRADE_WISE_EXAM_VIEW}>
            <GradeExamPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
