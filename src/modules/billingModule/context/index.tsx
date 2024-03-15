import React from "react";
import { Outlet } from "react-router-dom";

import FeeCategoryContextProvider, {
  FeeCategoryContext,
} from "./FeeCategoryContext";
import GradeFeeContextProvider, { GradeFeeContext } from "./GradeFeeContext";
import DiscountFeeContextProvider, {
  DiscountFeeContext,
} from "./DiscountFeeContext";

function ContextProvider() {
  return (
    <FeeCategoryContextProvider>
      <GradeFeeContextProvider>
        <DiscountFeeContextProvider>
          <Outlet />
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
  FeeCategoryContext,
  DiscountFeeContext,
};
