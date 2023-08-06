import React from "react";
import { Route } from "react-router-dom";
import { CreateHousePage, HousePage } from "./pages";
import { HouseContextProvider } from "./context";
function Index() {
  return (
    <Route path="/setting/houses" Component={HouseContextProvider}>
      <Route path={"create"} element={<CreateHousePage />} />
      <Route path={""} element={<HousePage />} />
    </Route>
  );
}

export default Index;
