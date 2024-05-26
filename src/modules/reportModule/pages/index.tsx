import { lazy } from "react";

const DailyAggregateAttendancePage = lazy(
  () => import("./DailyAggregateAttendancePage"),
);

const AttendanceLedgerPage = lazy(() => import("./AttendanceLedgerPage"));

export { DailyAggregateAttendancePage, AttendanceLedgerPage };
