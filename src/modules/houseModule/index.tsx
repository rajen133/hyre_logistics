import React from "react";
import { Route } from "react-router-dom";

import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";
import { AuthWrapper } from "components";

import { EditHousePage, HousePage } from "./pages";
import { HouseContextProvider } from "./context";
function Index() {
  return (
    <Route path="/setup/houses" Component={HouseContextProvider}>
      <Route
        path={"create"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.HOUSE_CREATE}
          >
            <EditHousePage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.HOUSE_UPDATE}
          >
            <EditHousePage />
          </AuthWrapper>
        }
      />
      <Route
        path={""}
        element={
          <AuthWrapper business_permission={BusinessPermissionEnum.HOUSE_VIEW}>
            <HousePage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
