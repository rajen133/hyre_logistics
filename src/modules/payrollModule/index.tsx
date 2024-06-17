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
  RulePolicyPage,
  EditRulePolicyPage,
  EmployeeBenefitsAndPayroll,
  InsurancePage,
  LoanPage,
  SalaryPage,
  EditInsurancePage,
  EditLoanPage,
  EditSalaryPage,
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
      <Route path={"rule-policy"}>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <RulePolicyPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <EditRulePolicyPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <EditRulePolicyPage />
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
      <Route
        path={"benefits-payroll"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
          >
            <EmployeeBenefitsAndPayroll />
          </AuthWrapper>
        }
      >
        <Route
          path={"insurance"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <InsurancePage />
            </AuthWrapper>
          }
        >
          <Route
            path={"create"}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <EditInsurancePage />
              </AuthWrapper>
            }
          />{" "}
          <Route
            path={`edit/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <EditInsurancePage />
              </AuthWrapper>
            }
          />
        </Route>
        <Route
          path={"loan"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <LoanPage />
            </AuthWrapper>
          }
        >
          <Route
            path={"create"}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <EditLoanPage />
              </AuthWrapper>
            }
          />
          <Route
            path={`edit/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <EditLoanPage />
              </AuthWrapper>
            }
          />
        </Route>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <SalaryPage />
            </AuthWrapper>
          }
        >
          <Route
            path={"create"}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <EditSalaryPage />
              </AuthWrapper>
            }
          />
          <Route
            path={`edit/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <EditSalaryPage />
              </AuthWrapper>
            }
          />
        </Route>
      </Route>
    </Route>
  );
}

export default Index;
