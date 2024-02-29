import React from "react";
import { Route } from "react-router-dom";
import { AuthWrapper } from "components";
import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";
import { BankPage, EditBankPage } from "./pages";
import { BankContextProvider } from "./context";

function Index() {
  return (
    <Route path="/setup/banks" Component={BankContextProvider}>
      <Route
        path={""}
        element={
          <AuthWrapper business_permission={BusinessPermissionEnum.BANK_VIEW}>
            <BankPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"create"}
        element={
          <AuthWrapper business_permission={BusinessPermissionEnum.BANK_CREATE}>
            <EditBankPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper business_permission={BusinessPermissionEnum.BANK_UPDATE}>
            <EditBankPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
