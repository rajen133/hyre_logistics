import React from "react";
import { Outlet } from "react-router-dom";

import FeeCategoryContextProvider, {
  FeeCategoryContext,
} from "./FeeCategoryContext";
import GradeFeeContextProvider, { GradeFeeContext } from "./GradeFeeContext";
import DiscountFeeContextProvider, {
  DiscountFeeContext,
} from "./DiscountFeeContext";
import InvoiceContextProvider, { InvoiceContext } from "./InvoiceContext";

function ContextProvider() {
  return (
    <FeeCategoryContextProvider>
      <GradeFeeContextProvider>
        <DiscountFeeContextProvider>
          <InvoiceContextProvider>
            <Outlet />
          </InvoiceContextProvider>
        </DiscountFeeContextProvider>
      </GradeFeeContextProvider>
    </FeeCategoryContextProvider>
  );
}
export default ContextProvider;

export {
  FeeCategoryContextProvider,
  GradeFeeContextProvider,
  GradeFeeContext,
  InvoiceContext,
  FeeCategoryContext,
  DiscountFeeContext,
};
