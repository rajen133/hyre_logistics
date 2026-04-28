import { lazy } from "react";

const TransactionPage = lazy(() => import("./TransactionPage"));
const TransactionDetailsPage = lazy(() => import("./TransactionDetailsPage"));
const PaymentStatusPage = lazy(() => import("./PaymentStatusPage"));
const WithdrawRequestPage = lazy(() => import("./WithdrawRequestPage"));
const WithdrawRequestDetailsPage = lazy(() => import("./WithdrawRequestDetailsPage"));
const RefundPage = lazy(() => import("./RefundPage"));
const ConnectIpsStatusPage = lazy(() => import("./ConnectIpsStatusPage"));
export {
  RefundPage,
  TransactionPage,
  TransactionDetailsPage,
  PaymentStatusPage,
  WithdrawRequestPage,
  ConnectIpsStatusPage,
  WithdrawRequestDetailsPage,
};
