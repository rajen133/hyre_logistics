import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum } from "interfaces";

import { EditQuestionPage, QuestionPage, GenerateQuestionPage } from "./pages";
import { DataContextProvider } from "./context";

function Index() {
  return (
    <Route path="/question" Component={DataContextProvider}>
      <Route path={"generate"} element={<GenerateQuestionPage />} />
      <Route path={"create"} element={<EditQuestionPage />} />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={<EditQuestionPage />}
      />{" "}
      <Route path={""} element={<QuestionPage />} />
    </Route>
  );
}

export default Index;
