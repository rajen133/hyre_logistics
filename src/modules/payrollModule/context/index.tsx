import React from "react";
import { Outlet } from "react-router-dom";

import SalaryTopicContextProvider, {
  SalaryTopicContext,
} from "./SalaryTopicContext";
import BasicSalaryContextProvider, {
  BasicSalaryContext,
} from "./BasicSalaryContext";
import TaxRuleContextProvider, { TaxRuleContext } from "./TaxRuleContext";

function ContextProvider() {
  return (
    <TaxRuleContextProvider>
      <BasicSalaryContextProvider>
        <SalaryTopicContextProvider>
          <Outlet />
        </SalaryTopicContextProvider>
      </BasicSalaryContextProvider>
    </TaxRuleContextProvider>
  );
}
export default ContextProvider;

export { SalaryTopicContext, BasicSalaryContext, TaxRuleContext };
