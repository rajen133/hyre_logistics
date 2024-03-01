import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";

import { EditQuestionCategoryPage, QuestionCategoryPage } from "./pages";
import { DataContextProvider } from "./context";
import { AuthWrapper } from "components";

function Index() {
  return (
    <Route path="/question/category" Component={DataContextProvider}>
      <Route
        path={"create"}
        element={
          <AuthWrapper
            business_permission={
              BusinessPermissionEnum.QUESTION_CATEGORY_CREATE
            }
          >
            <EditQuestionCategoryPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            business_permission={
              BusinessPermissionEnum.QUESTION_CATEGORY_UPDATE
            }
          >
            <EditQuestionCategoryPage />
          </AuthWrapper>
        }
      />{" "}
      <Route
        path={""}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.QUESTION_CATEGORY_VIEW}
          >
            <QuestionCategoryPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
