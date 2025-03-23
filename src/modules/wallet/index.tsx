import React from "react";
import { Route } from "react-router-dom";
import {
  PaymentStatusPage,
  TransactionDetailsPage,
  TransactionPage,
  WithdrawRequestPage,
} from "./pages";
import ContextProvider from "./context";
import { ParamsNames } from "interfaces";

function Index() {
  return (
    <Route path={"wallet/"} element={<ContextProvider />}>
      <Route path={"transactions"} element={<TransactionPage />}>
        <Route
          path={`details/:${ParamsNames.ID}`}
          element={<TransactionDetailsPage />}
        />
      </Route>
      <Route path={`payment/status`} element={<PaymentStatusPage />} />
      <Route path={`withdraw-requests`} element={<WithdrawRequestPage />} />
    </Route>
  );
}

export default Index;
