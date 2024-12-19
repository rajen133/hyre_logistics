import React from "react";
import { Route } from "react-router-dom";

import { ParamsStringEnum, RoleTypeEnum } from "interfaces";
import { AuthWrapper } from "components";

import { EditTenantPage, TenantDetailsPage, TenantPage } from "./pages";
import { TenantContextProvider } from "./context";

function Index() {
  return (
    <Route path="/tenant" Component={TenantContextProvider}>
      <Route
        path={""}
        element={
          <AuthWrapper onlyFor={RoleTypeEnum.SUPER_ADMIN}>
            <TenantPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"create"}
        element={
          <AuthWrapper onlyFor={RoleTypeEnum.SUPER_ADMIN}>
            <EditTenantPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper onlyFor={RoleTypeEnum.SUPER_ADMIN}>
            <EditTenantPage />
          </AuthWrapper>
        }
      />{" "}
      <Route
        path={`details/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper onlyFor={RoleTypeEnum.SUPER_ADMIN}>
            <TenantDetailsPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
