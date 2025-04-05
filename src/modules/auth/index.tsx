import React from "react";
import { Route } from "react-router-dom";
import { LoginPage, OTPVerificationPage } from "./pages";
import { AuthContextProvider } from "./context";
import { PageTransition } from "components";

function Index() {
  return (
    <Route path="/" element={<AuthContextProvider />}>
      {/*/auth/google/verify/*/}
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
