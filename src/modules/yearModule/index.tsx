import React from "react";
import { Route } from "react-router-dom";
import { EditYearPage, YearPage } from "./pages";
import { YearContextProvider } from "./context";
import { ParamsStringEnum } from "../../interfaces";
function Index() {
  return (
    <Route path="/setting/years" Component={YearContextProvider}>
      <Route path={"create"} element={<EditYearPage />} />
      <Route path={`edit/:${ParamsStringEnum.ID}`} element={<EditYearPage />} />
      <Route path={""} element={<YearPage />} />
    </Route>
  );
}

export default Index;
