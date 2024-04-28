import React, { lazy } from "react";
import { Outlet } from "react-router-dom";

const UserLevelDataContextProvider = lazy(
  () => import("./UserLevelDataContext"),
);
const AttributeContextProvider = lazy(() => import("./AttributeContext"));

import { UserLevelDataContext } from "./UserLevelDataContext";
import { AttributeContext } from "./AttributeContext";

function ContextProvider() {
  return (
    <UserLevelDataContextProvider>
      <AttributeContextProvider>
        <Outlet />
      </AttributeContextProvider>
    </UserLevelDataContextProvider>
  );
}
export default ContextProvider;
export { UserLevelDataContext, AttributeContext };
