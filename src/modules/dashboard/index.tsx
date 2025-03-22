import React from "react";
import { Route } from "react-router-dom";
import { DashboardPage } from "./pages";

function Index() {
  return (
    <Route path="/">
      <Route path={"dashboard"} element={<DashboardPage />} />
    </Route>
  );
}

export default Index;
