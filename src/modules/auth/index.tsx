import React from "react";
import { Route } from "react-router-dom";
import { LoginPage, OTPVerificationPage } from "./pages";
import { AuthContextProvider } from "./context";
import { ParamsNames } from "interfaces";

function Index() {
  return (
    <Route path="/" element={<AuthContextProvider />}>
      <Route path={""} element={<LoginPage />} />
      <Route path={`login/otp/`} element={<OTPVerificationPage />} />
    </Route>
  );
}

export default Index;
