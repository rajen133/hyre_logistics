import React from "react";
import { Route } from "react-router-dom";

import { EditResultPage } from "./pages";
import { DataContextProvider } from "./context";

function Index() {
  return (
    <Route path="/result" Component={DataContextProvider}>
      <Route path={"create"} element={<EditResultPage />} />
    </Route>
  );
}

export default Index;
