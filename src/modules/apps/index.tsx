import React from "react";
import { Route } from "react-router-dom";
import { CanAccessPage, PageTransition } from "components";
import AppsPage from "./pages/AppsPage";
import { AccessPolicyEnum } from "interfaces";

function Index() {
  return (
    <Route path="apps">
      <Route
        index
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <CanAccessPage requirement={AccessPolicyEnum.APPS}>
              <AppsPage />
            </CanAccessPage>
          </PageTransition>
        }
      />
    </Route>
  );
}

export default Index;
