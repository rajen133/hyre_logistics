import React from "react";
import { Route } from "react-router-dom";
import { CreateYearPage } from "./pages";
import { YearContextProvider } from "./context";
function Index() {
  return (
    <Route path="/setting/years" Component={YearContextProvider}>
      <Route path={"create"} element={<CreateYearPage />} />
    </Route>
  );
}

export default Index;
