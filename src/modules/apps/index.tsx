import React from "react";
import { Route } from "react-router-dom";
import { ACCESS_REQUIREMENTS } from "constant";
import { CanAccessPage, PageTransition } from "components";
import AppsPage from "./pages/AppsPage";

function Index() {
  return (
    <Route path="apps">
      <Route
        index
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.apps}>
              <AppsPage />
            </CanAccessPage>
          </PageTransition>
        }
      />
    </Route>
  );
}

export default Index;
