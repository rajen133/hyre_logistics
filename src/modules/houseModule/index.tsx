import React from "react";
import { Route } from "react-router-dom";

import { ParamsStringEnum } from "interfaces";

import { EditHousePage, HousePage } from "./pages";
import { HouseContextProvider } from "./context";
function Index() {
  return (
    <Route path="/setting/houses" Component={HouseContextProvider}>
      <Route path={"create"} element={<EditHousePage />} />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={<EditHousePage />}
      />
      <Route path={""} element={<HousePage />} />
    </Route>
  );
}

export default Index;
