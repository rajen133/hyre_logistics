import React from "react";
import { Route } from "react-router-dom";
import { CreateGradePage, GradePage } from "./pages";
import { GradeContextProvider } from "./context";
function Index() {
  return (
    <Route path="/setting/grades" Component={GradeContextProvider}>
      <Route path={""} index element={<GradePage />} />
      <Route path={"create"} element={<CreateGradePage />} />
    </Route>
  );
}

export default Index;
