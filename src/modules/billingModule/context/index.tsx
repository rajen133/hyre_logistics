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
import PaymentContextProvider, { PaymentContext } from "./PaymentContext";
import BillSettingContextProvider, {
  BillSettingContext,
} from "./SettingContext";

function ContextProvider() {
  return (
    <BillSettingContextProvider>
      <FeeCategoryContextProvider>
        <GradeFeeContextProvider>
          <DiscountFeeContextProvider>
            <InvoiceContextProvider>
              <PaymentContextProvider>
                <Outlet />
              </PaymentContextProvider>
            </InvoiceContextProvider>
          </DiscountFeeContextProvider>
        </GradeFeeContextProvider>
      </FeeCategoryContextProvider>
    </BillSettingContextProvider>
  );
}
export default ContextProvider;

export {
  FeeCategoryContextProvider,
  GradeFeeContextProvider,
  GradeFeeContext,
  InvoiceContext,
  FeeCategoryContext,
  PaymentContext,
  DiscountFeeContext,
  BillSettingContext,
};
