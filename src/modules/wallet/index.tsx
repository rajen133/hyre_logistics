import React from "react";
import { Route } from "react-router-dom";
import { ACCESS_REQUIREMENTS } from "constant";
import {
  PaymentStatusPage,
  RefundPage,
  TransactionDetailsPage,
  TransactionPage,
  WithdrawRequestDetailsPage,
  WithdrawRequestPage,
} from "./pages";
import { ParamsNames } from "interfaces";
import { CanAccessPage, PageTransition } from "components";

function Index() {
  return (
    <Route path={"wallet/"}>
      <Route
        path={"transactions"}
        element={
          <PageTransition>
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.walletTransactions}>
              <TransactionPage />
            </CanAccessPage>
          </PageTransition>
        }
      />
      <Route
        path={`transactions/details/:${ParamsNames.ID}`}
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.walletTransactions}>
              <TransactionDetailsPage />
            </CanAccessPage>
          </PageTransition>
        }
      />
      <Route path={`payment/status`} element={<PaymentStatusPage />} />
      <Route
        path={`withdraw-requests`}
        element={
          <PageTransition>
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.withdrawRequests}>
              <WithdrawRequestPage />
            </CanAccessPage>
          </PageTransition>
        }
      />
      <Route
        path={`withdraw-requests/details/:${ParamsNames.ID}`}
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.withdrawRequests}>
              <WithdrawRequestDetailsPage />
            </CanAccessPage>
          </PageTransition>
        }
      />
      <Route
        path={`refunds`}
        element={
          <PageTransition>
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.refunds}>
              <RefundPage />
            </CanAccessPage>
          </PageTransition>
        }
      />
    </Route>
  );
}

export default Index;
