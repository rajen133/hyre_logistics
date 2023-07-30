import React from "react";
import { Route } from "react-router-dom";
import { LoginPage } from "./pages";
import { DataContextProvider } from "./context";

function Index() {
  return (
    <Route path="/auth" element={<DataContextProvider />}>
      <Route path={"login"} element={<LoginPage />} />
    </Route>
  );
}

export default Index;
