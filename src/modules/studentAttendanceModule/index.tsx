import React from "react";
import { Route } from "react-router-dom";

import { EditAttendancePage } from "./pages";
import { DataContextProvider } from "./context";
import { BusinessPermissionEnum } from "interfaces";
import { AuthWrapper } from "components";

function Index() {
  return (
    <Route path="/students/attendance" Component={DataContextProvider}>
      <Route
        path={""}
        element={
          <AuthWrapper permission={BusinessPermissionEnum.ATTENDANCE_UPDATE}>
            <EditAttendancePage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
