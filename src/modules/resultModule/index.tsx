import React from "react";
import { Route } from "react-router-dom";

import { EditResultPage, MarksheetPage, ResultPublishPage } from "./pages";
import ContextProvider from "./context";

function Index() {
  return (
    <Route path="/result" Component={ContextProvider}>
      <Route path={"create"} element={<EditResultPage />} />
      <Route path={"marksheet"} element={<MarksheetPage />} />
      <Route path={"publish"} element={<ResultPublishPage />} />
    </Route>
  );
}

export default Index;
