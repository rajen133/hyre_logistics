import React from "react";
import { Route } from "react-router-dom";

import { EditAttendancePage } from "./pages";
import { DataContextProvider } from "./context";

function Index() {
  return (
    <Route path="/attendance/student" Component={DataContextProvider}>
      <Route path={""} element={<EditAttendancePage />} />
    </Route>
  );
}

export default Index;
