import { lazy } from "react";

const TransactionPage = lazy(() => import("./TransactionPage"));
const TransactionDetailsPage = lazy(() => import("./TransactionDetailsPage"));
const PaymentStatusPage = lazy(() => import("./PaymentStatusPage"));
const WithdrawRequestPage = lazy(() => import("./WithdrawRequestPage"));
const WithdrawRequestDetailsPage = lazy(() => import("./WithdrawRequestDetailsPage"));
const RefundPage = lazy(() => import("./RefundPage"));
export {
  RefundPage,
  TransactionPage,
  TransactionDetailsPage,
  PaymentStatusPage,
  WithdrawRequestPage,
  WithdrawRequestDetailsPage,
};
