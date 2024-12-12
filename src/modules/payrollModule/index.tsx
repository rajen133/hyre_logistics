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
  PayslipPage,
  GeneratePaySlipPage,
} from "./pages";

function Index() {
  return (
    <Route path="/payroll" Component={ContextProvider}>
      <Route path={"salary-topics"}>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.SALARY_TOPIC_VIEW}
            >
              <SalaryTopicPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.SALARY_TOPIC_CREATE}
            >
              <EditSalaryTopicPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.SALARY_TOPIC_UPDATE}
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
              business_permission={BusinessPermissionEnum.RULE_POLICY_VIEW}
            >
              <RulePolicyPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.RULE_POLICY_CREATE}
            >
              <EditRulePolicyPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.RULE_POLICY_UPDATE}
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
              business_permission={BusinessPermissionEnum.BASIC_SALARY_VIEW}
            >
              <BasicSalaryPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BASIC_SALARY_CREATE}
            >
              <EditBasicSalaryPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BASIC_SALARY_UPDATE}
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
              business_permission={BusinessPermissionEnum.TAX_RULE_VIEW}
            >
              <TaxRulePage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.TAX_RULE_CREATE}
            >
              <EditTaxRulePage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.TAX_RULE_UPDATE}
            >
              <EditTaxRulePage />
            </AuthWrapper>
          }
        />
      </Route>
      <Route
        path={"benefits-payroll"}
        element={
          <AuthWrapper>
            <EmployeeBenefitsAndPayroll />
          </AuthWrapper>
        }
      >
        <Route
          path={"insurance"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.STAFF_INSURANCE_VIEW}
            >
              <InsurancePage />
            </AuthWrapper>
          }
        >
          <Route
            path={"create"}
            element={
              <AuthWrapper
                business_permission={
                  BusinessPermissionEnum.STAFF_INSURANCE_CREATE
                }
              >
                <EditInsurancePage />
              </AuthWrapper>
            }
          />{" "}
          <Route
            path={`edit/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                business_permission={
                  BusinessPermissionEnum.STAFF_INSURANCE_UPDATE
                }
              >
                <EditInsurancePage />
              </AuthWrapper>
            }
          />
        </Route>{" "}
        {/*TODO: business permission update*/}
        <Route
          path={"payslips"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.STAFF_INSURANCE_VIEW}
            >
              <PayslipPage />
            </AuthWrapper>
          }
        >
          <Route
            path={`generate/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                business_permission={
                  BusinessPermissionEnum.STAFF_INSURANCE_UPDATE
                }
              >
                <GeneratePaySlipPage />
              </AuthWrapper>
            }
          />
        </Route>
        <Route
          path={"loan"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.STAFF_LOAN_VIEW}
            >
              <LoanPage />
            </AuthWrapper>
          }
        >
          <Route
            path={"create"}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.STAFF_LOAN_CREATE}
              >
                <EditLoanPage />
              </AuthWrapper>
            }
          />
          <Route
            path={`edit/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.STAFF_LOAN_UPDATE}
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
              business_permission={BusinessPermissionEnum.STAFF_SALARY_VIEW}
            >
              <SalaryPage />
            </AuthWrapper>
          }
        >
          <Route
            path={"create"}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.STAFF_SALARY_CREATE}
              >
                <EditSalaryPage />
              </AuthWrapper>
            }
          />
          <Route
            path={`edit/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.STAFF_SALARY_UPDATE}
              >
                <EditSalaryPage />
              </AuthWrapper>
            }
          />
        </Route>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.STAFF_SALARY_VIEW}
            >
              <SalaryPage />
            </AuthWrapper>
          }
        >
          <Route
            path={"create"}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.STAFF_SALARY_CREATE}
              >
                <EditSalaryPage />
              </AuthWrapper>
            }
          />
          <Route
            path={`edit/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.STAFF_SALARY_UPDATE}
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
