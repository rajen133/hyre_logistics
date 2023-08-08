import React from "react";
import { Route } from "react-router-dom";
import { CreateSubjectPage, SubjectPage } from "./pages";
import { SubjectContextProvider } from "./context";
function Index() {
  return (
    <Route path="/setting/subjects" Component={SubjectContextProvider}>
      <Route path={"create"} element={<CreateSubjectPage />} />
      <Route path={""} element={<SubjectPage />} />
    </Route>
  );
}

export default Index;
