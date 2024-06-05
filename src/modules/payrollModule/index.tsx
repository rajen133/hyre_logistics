import React from "react";
import { Route } from "react-router-dom";

import { AuthWrapper } from "components";
import { BusinessPermissionEnum, ParamsStringEnum } from "interfaces";

import ContextProvider from "./context";
import {
  BasicSalaryPage,
  EditBasicSalaryPage,
  EditSalaryTopicPage,
  SalaryTopicPage,
  TaxRulePage,
  EditTaxRulePage,
} from "./pages";

function Index() {
  return (
    <Route path="/payroll" Component={ContextProvider}>
      {/*TODO: update business permission*/}
      <Route path={"salary-topics"}>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <SalaryTopicPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <EditSalaryTopicPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <EditSalaryTopicPage />
            </AuthWrapper>
          }
        />
      </Route>
      <Route path={"basic-salary"}>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <BasicSalaryPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <EditBasicSalaryPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <EditBasicSalaryPage />
            </AuthWrapper>
          }
        />
      </Route>
      <Route path={"tax-rule"}>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <TaxRulePage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <EditTaxRulePage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <EditTaxRulePage />
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
