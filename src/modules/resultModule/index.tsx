import React from "react";
import { Route } from "react-router-dom";

import { EditResultPage, MarksheetPage } from "./pages";
import ContextProvider from "./context";

function Index() {
  return (
    <Route path="/result" Component={ContextProvider}>
      <Route path={"create"} element={<EditResultPage />} />
      <Route path={"marksheet"} element={<MarksheetPage />} />
    </Route>
  );
}

export default Index;
