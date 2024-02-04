import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum, PermissionEnum } from "interfaces";

import { EditQuestionPage, QuestionPage, GenerateQuestionPage } from "./pages";
import { DataContextProvider } from "./context";
import { AuthWrapper } from "components";

function Index() {
  return (
    <Route path="/question" Component={DataContextProvider}>
      <Route
        path={"generate"}
        element={
          <AuthWrapper permission={PermissionEnum.QUESTION_GENERATE}>
            <GenerateQuestionPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"create"}
        element={
          <AuthWrapper permission={PermissionEnum.QUESTION_CREATE}>
            <EditQuestionPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper permission={PermissionEnum.QUESTION_UPDATE}>
            <EditQuestionPage />
          </AuthWrapper>
        }
      />{" "}
      <Route
        path={""}
        element={
          <AuthWrapper permission={PermissionEnum.QUESTION_VIEW}>
            <QuestionPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
