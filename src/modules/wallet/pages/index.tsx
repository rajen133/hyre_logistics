import { lazy } from "react";

const TransactionPage = lazy(() => import("./TransactionPage"));
const TransactionDetailsPage = lazy(() => import("./TransactionDetailsPage"));
const PaymentStatusPage = lazy(() => import("./PaymentStatusPage"));

export { TransactionPage, TransactionDetailsPage, PaymentStatusPage };
