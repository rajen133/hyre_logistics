import React from "react";
import { Route } from "react-router-dom";
import { PageTransition } from "components";
import AppsPage from "./pages/AppsPage";

function Index() {
  return (
    <Route path="apps">
      <Route
        index
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <AppsPage />
          </PageTransition>
        }
      />
    </Route>
  );
}

export default Index;
