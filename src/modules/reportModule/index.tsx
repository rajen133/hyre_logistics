import React from "react";
import { Route } from "react-router-dom";
import { BusinessPermissionEnum } from "interfaces";
import { AuthWrapper } from "components";

import { DataContextProvider } from "./context";
import { YearPaDailyAggregateAttendancePage } from "./pages";

function Index() {
  return (
    <Route path="/report" Component={DataContextProvider}>
      <Route
        path={"daily-aggregate-attendance"}
        element={
          // TODO: update business permission
          <AuthWrapper business_permission={BusinessPermissionEnum.YEAR_CREATE}>
            <YearPaDailyAggregateAttendancePage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
