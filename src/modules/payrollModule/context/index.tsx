import React from "react";
import { Outlet } from "react-router-dom";

import SalaryTopicContextProvider, {
  SalaryTopicContext,
} from "./SalaryTopicContext";
import BasicSalaryContextProvider, {
  BasicSalaryContext,
} from "./BasicSalaryContext";
import TaxRuleContextProvider, { TaxRuleContext } from "./TaxRuleContext";
import RulePolicyContextProvider, {
  RulePolicyContext,
} from "./RulePolicyContext";
import LoanContextProvider, { LoanContext } from "./LoanContext";
import SalaryContextProvider, { SalaryContext } from "./SalaryContext";
import InsuranceContextProvider, { InsuranceContext } from "./InsuranceContext";
import PayslipContextProvider, { PayslipContext } from "./PayslipContext";

function ContextProvider() {
  return (
    <TaxRuleContextProvider>
      <BasicSalaryContextProvider>
        <SalaryTopicContextProvider>
          <RulePolicyContextProvider>
            <LoanContextProvider>
              <SalaryContextProvider>
                <InsuranceContextProvider>
                  <PayslipContextProvider>
                    <Outlet />
                  </PayslipContextProvider>
                </InsuranceContextProvider>
              </SalaryContextProvider>
            </LoanContextProvider>
          </RulePolicyContextProvider>
        </SalaryTopicContextProvider>
      </BasicSalaryContextProvider>
    </TaxRuleContextProvider>
  );
}
export default ContextProvider;

export {
  SalaryTopicContext,
  BasicSalaryContext,
  TaxRuleContext,
  LoanContext,
  SalaryContext,
  InsuranceContext,
  RulePolicyContext,
  PayslipContext,
};
