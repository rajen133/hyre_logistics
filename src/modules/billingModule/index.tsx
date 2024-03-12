import React from "react";
import { Route } from "react-router-dom";

import { AuthWrapper } from "components";
import { BusinessPermissionEnum, ParamsStringEnum } from "interfaces";

import ContextProvider from "./context";
import { EditFeeCategoryPage, FeeCategoryPage } from "./pages";

function Index() {
  return (
    <Route path="/billing" Component={ContextProvider}>
      <Route path={"fee-category"}>
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.FEE_CATEGORY_CREATE}
            >
              <EditFeeCategoryPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.FEE_CATEGORY_UPDATE}
            >
              <EditFeeCategoryPage />
            </AuthWrapper>
          }
        />
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.FEE_CATEGORY_VIEW}
            >
              <FeeCategoryPage />
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
