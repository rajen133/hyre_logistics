import React from "react";
import { Route } from "react-router-dom";
import { GoogleVerifyPage, LoginPage, OTPVerificationPage, GoogleLoginFailed } from "./pages";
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
        path={`login/otp`}
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <OTPVerificationPage />
          </PageTransition>
        }
      />
      <Route
        path={`auth/google/failed`}
        element={
          <PageTransition>
            <GoogleLoginFailed />
          </PageTransition>
        }
      />
    </Route>
  );
}

export default Index;
