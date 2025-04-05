import React from "react";
import { Route } from "react-router-dom";
import { GoogleVerifyPage, LoginPage, OTPVerificationPage } from "./pages";
import { AuthContextProvider } from "./context";
import { PageTransition } from "components";

function Index() {
  return (
    <Route path="/" element={<AuthContextProvider />}>
      <Route
        path={"auth/google/verify"}
        element={
          <PageTransition>
            <GoogleVerifyPage />
          </PageTransition>
        }
      />{" "}
      <Route
        path={""}
        element={
          <PageTransition>
            <LoginPage />
          </PageTransition>
        }
      />
      <Route
        path={`login/otp/`}
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <OTPVerificationPage />
          </PageTransition>
        }
      />
    </Route>
  );
}

export default Index;
