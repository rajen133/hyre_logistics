import React from "react";
import { Outlet } from "react-router-dom";

import FeeCategoryContextProvider, {
  FeeCategoryContext,
} from "./FeeCategoryContext";

function ContextProvider() {
  return (
    <FeeCategoryContextProvider>
      <Outlet />
    </FeeCategoryContextProvider>
  );
}
export default ContextProvider;
export { FeeCategoryContextProvider, FeeCategoryContext };
