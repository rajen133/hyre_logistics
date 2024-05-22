import { lazy } from "react";

const YearPaDailyAggregateAttendancePage = lazy(
  () => import("./DailyAggregateAttendancePage"),
);

export { YearPaDailyAggregateAttendancePage };
