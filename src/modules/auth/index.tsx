import React from "react";
import { Route } from "react-router-dom";
import { LoginPage } from "./pages";

function Index() {
  return (
    <Route path="/">
      <Route path={"login"} element={<LoginPage />} />
    </Route>
  );
}

export default Index;
