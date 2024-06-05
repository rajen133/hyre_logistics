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
          // TODO: update business permission
          <AuthWrapper business_permission={BusinessPermissionEnum.YEAR_CREATE}>
            <DailyAggregateAttendancePage />
          </AuthWrapper>
        }
      />{" "}
      <Route
        path={"attendance-ledger"}
        element={
          // TODO: update business permission
          <AuthWrapper business_permission={BusinessPermissionEnum.YEAR_CREATE}>
            <AttendanceLedgerPage />
          </AuthWrapper>
        }
      />{" "}
      <Route
        path={`payment/:${ParamsStringEnum.TYPE}`}
        element={
          // TODO: update business permission
          <AuthWrapper business_permission={BusinessPermissionEnum.YEAR_CREATE}>
            <PaymentReportPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
