import React from "react";
import { Route } from "react-router-dom";
import { ChangePasswordPage } from "./pages";
import { DataContextProvider } from "./context";

function Index() {
  return (
    <Route path="/profile" element={<DataContextProvider />}>
      <Route path={"change-password"} element={<ChangePasswordPage />} />
    </Route>
  );
}

export default Index;
