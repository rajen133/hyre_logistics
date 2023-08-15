import React from "react";
import { Route } from "react-router-dom";

import { ParamsStringEnum } from "interfaces";

import { EditSubjectPage, SubjectPage } from "./pages";
import { SubjectContextProvider } from "./context";
function Index() {
  return (
    <Route path="/setting/subjects" Component={SubjectContextProvider}>
      <Route path={"create"} element={<EditSubjectPage />} />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={<EditSubjectPage />}
      />
      <Route path={""} element={<SubjectPage />} />
    </Route>
  );
}

export default Index;
