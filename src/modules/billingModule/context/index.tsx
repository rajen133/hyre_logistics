import React from "react";
import { Outlet } from "react-router-dom";

import FeeCategoryContextProvider, {
  FeeCategoryContext,
} from "./FeeCategoryContext";
import GradeFeeContextProvider, { GradeFeeContext } from "./GradeFeeContext";

function ContextProvider() {
  return (
    <FeeCategoryContextProvider>
      <GradeFeeContextProvider>
        <Outlet />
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
};
