import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum } from "interfaces";

import { EditAssignmentPage, AssignmentPage } from "./pages";
import { YearContextProvider } from "./context";

function Index() {
  return (
    <Route path="/assignments" Component={YearContextProvider}>
      <Route path={""} element={<AssignmentPage />} />
      <Route path={"create"} element={<EditAssignmentPage />} />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={<EditAssignmentPage />}
      />
    </Route>
  );
}

export default Index;
