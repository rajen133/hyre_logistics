import React from "react";
import { Route } from "react-router-dom";
import {
  PaymentStatusPage,
  RefundPage,
  TransactionDetailsPage,
  TransactionPage,
  WithdrawRequestDetailsPage,
  WithdrawRequestPage,
} from "./pages";
import { AccessPolicyEnum, ParamsNames } from "interfaces";
import { CanAccessPage, PageTransition } from "components";

function Index() {
  return (
    <Route path={"wallet/"}>
      <Route
        path={"transactions"}
        element={
          <PageTransition>
            <CanAccessPage requirement={AccessPolicyEnum.WALLET_TRANSACTIONS}>
              <TransactionPage />
            </CanAccessPage>
          </PageTransition>
        }
      />
      <Route
        path={`transactions/details/:${ParamsNames.ID}`}
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <CanAccessPage requirement={AccessPolicyEnum.WALLET_TRANSACTIONS}>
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
            <CanAccessPage requirement={AccessPolicyEnum.WITHDRAW_REQUESTS}>
              <WithdrawRequestPage />
            </CanAccessPage>
          </PageTransition>
        }
      />
      <Route
        path={`withdraw-requests/details/:${ParamsNames.ID}`}
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <CanAccessPage requirement={AccessPolicyEnum.WITHDRAW_REQUESTS}>
              <WithdrawRequestDetailsPage />
            </CanAccessPage>
          </PageTransition>
        }
      />
      <Route
        path={`refunds`}
        element={
          <PageTransition>
            <CanAccessPage requirement={AccessPolicyEnum.REFUNDS}>
              <RefundPage />
            </CanAccessPage>
          </PageTransition>
        }
      />
    </Route>
  );
}

export default Index;
