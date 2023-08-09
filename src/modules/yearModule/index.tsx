import React from "react";
import { Route } from "react-router-dom";
import { CreateYearPage, YearPage } from "./pages";
import { YearContextProvider } from "./context";
function Index() {
  return (
    <Route path="/setting/years" Component={YearContextProvider}>
      <Route path={"create"} element={<CreateYearPage />} />
      <Route path={""} element={<YearPage />} />
    </Route>
  );
}

export default Index;
