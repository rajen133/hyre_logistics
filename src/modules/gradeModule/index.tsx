import React from "react";
import { Route } from "react-router-dom";
import { CreateGradePage } from "./pages";
import { GradeContextProvider } from "./context";
function Index() {
  return (
    <Route path="/setting/grades" Component={GradeContextProvider}>
      <Route path={"create"} index element={<CreateGradePage />} />
    </Route>
  );
}

export default Index;
