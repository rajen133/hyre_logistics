import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum } from "interfaces";

import { EditQuestionCategoryPage, QuestionCategoryPage } from "./pages";
import { DataContextProvider } from "./context";

function Index() {
  return (
    <Route path="/question/category" Component={DataContextProvider}>
      <Route path={"create"} element={<EditQuestionCategoryPage />} />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={<EditQuestionCategoryPage />}
      />{" "}
      <Route path={""} element={<QuestionCategoryPage />} />
    </Route>
  );
}

export default Index;
