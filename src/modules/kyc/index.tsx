import React from "react";
import { Route } from "react-router-dom";
import { EditKycPage, KYCDetailsPage, KYCPage, MyKycPage } from "./pages";
import ContextProvider from "./context";
import { ParamsNames } from "interfaces";

function Index() {
  return (
    <Route path="/kyc" element={<ContextProvider />}>
      <Route path={""} element={<KYCPage />}>
        <Route path={`:${ParamsNames.ID}`} element={<KYCDetailsPage />} />
      </Route>
      <Route path={`details/:${ParamsNames.ID}`} element={<KYCDetailsPage />} />
      <Route path={"my"} element={<MyKycPage />} />
      <Route path={"edit"} element={<EditKycPage />} />
    </Route>
  );
}

export default Index;
