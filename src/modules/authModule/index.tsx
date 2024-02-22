import React from "react";
import { Route } from "react-router-dom";
import { LoginPage, ForgotPasswordPage } from "./pages";
import { DataContextProvider } from "./context";

function Index() {
  return (
    <Route path="/auth" element={<DataContextProvider />}>
      <Route path={"login"} element={<LoginPage />} />
      <Route path={"forgot-password"} element={<ForgotPasswordPage />} />
    </Route>
  );
}

export default Index;
