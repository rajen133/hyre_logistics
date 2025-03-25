import React from "react";
import { Route } from "react-router-dom";
import { DashboardPage, NotificationPage } from "./pages";

function Index() {
  return (
    <Route path="/">
      <Route path={"dashboard"} element={<DashboardPage />} />
      <Route path={"notifications"} element={<NotificationPage />} />
    </Route>
  );
}

export default Index;
