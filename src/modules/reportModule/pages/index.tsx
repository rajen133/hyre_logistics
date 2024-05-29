import { lazy } from "react";

const DailyAggregateAttendancePage = lazy(
  () => import("./DailyAggregateAttendancePage"),
);

const AttendanceLedgerPage = lazy(() => import("./AttendanceLedgerPage"));
const PaymentReportPage = lazy(() => import("./PaymentReportPage"));

export {
  DailyAggregateAttendancePage,
  AttendanceLedgerPage,
  PaymentReportPage,
};
