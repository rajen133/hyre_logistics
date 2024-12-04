import React from "react";
import { Route } from "react-router-dom";
import { BusinessPermissionEnum, ParamsStringEnum } from "interfaces";
import { AuthWrapper } from "components";

import { DataContextProvider } from "./context";
import {
  DailyAggregateAttendancePage,
  AttendanceLedgerPage,
  PaymentReportPage,
} from "./pages";

function Index() {
  return (
    <Route path="/report" Component={DataContextProvider}>
      <Route
        path={"daily-aggregate-attendance"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.ATTENDANCE_REPORT_VIEW}
          >
            <DailyAggregateAttendancePage />
          </AuthWrapper>
        }
      />{" "}
      <Route
        path={"attendance-ledger"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.ATTENDANCE_LEDGER_VIEW}
          >
            <AttendanceLedgerPage />
          </AuthWrapper>
        }
      />{" "}
      <Route
        path={`payment/:${ParamsStringEnum.TYPE}`}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.PAYMENT_REPORT_VIEW}
          >
            <PaymentReportPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
