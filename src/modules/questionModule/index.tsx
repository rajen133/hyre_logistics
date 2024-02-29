import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";

import { EditQuestionPage, QuestionPage, GenerateQuestionPage } from "./pages";
import { DataContextProvider } from "./context";
import { AuthWrapper } from "components";

function Index() {
  return (
    <Route path="/question" Component={DataContextProvider}>
      <Route
        path={"generate"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.QUESTION_GENERATE}
          >
            <GenerateQuestionPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"create"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.QUESTION_CREATE}
          >
            <EditQuestionPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.QUESTION_UPDATE}
          >
            <EditQuestionPage />
          </AuthWrapper>
        }
      />{" "}
      <Route
        path={""}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.QUESTION_VIEW}
          >
            <QuestionPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
