import React, { lazy } from "react";
import { Outlet } from "react-router-dom";

const FeeCategoryContextProvider = lazy(() => import("./FeeCategoryContext"));
const GradeFeeContextProvider = lazy(() => import("./GradeFeeContext"));
const InvoiceContextProvider = lazy(() => import("./InvoiceContext"));
const PaymentContextProvider = lazy(() => import("./PaymentContext"));
const BillSettingContextProvider = lazy(() => import("./SettingContext"));
const DiscountFeeContextProvider = lazy(() => import("./DiscountFeeContext"));

import { FeeCategoryContext } from "./FeeCategoryContext";
import { GradeFeeContext } from "./GradeFeeContext";
import { DiscountFeeContext } from "./DiscountFeeContext";
import { InvoiceContext } from "./InvoiceContext";
import { PaymentContext } from "./PaymentContext";
import { BillSettingContext } from "./SettingContext";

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
