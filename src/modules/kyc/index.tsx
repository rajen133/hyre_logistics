import React from "react";
import { Route } from "react-router-dom";
import { KYCPage } from "./pages";

function Index() {
  return (
    <Route path="/kyc">
      <Route path={""} element={<KYCPage />} />
    </Route>
  );
}

export default Index;
