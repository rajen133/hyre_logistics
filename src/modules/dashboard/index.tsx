import React from "react";
import { Route } from "react-router-dom";
import { DashboardPage, MorePage, NotificationPage } from "./pages";
import { PageTransition } from "components";

function Index() {
  return (
    <Route path="/">
      <Route path={"dashboard"} element={<DashboardPage />} />
      <Route
        path={"notifications"}
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <NotificationPage />
          </PageTransition>
        }
      />
      <Route
        path={"more"}
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <MorePage />
          </PageTransition>
        }
      />
    </Route>
  );
}

export default Index;
