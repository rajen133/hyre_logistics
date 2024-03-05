import React from "react";
import { Outlet } from "react-router-dom";

import UserLevelDataContextProvider, {
  UserLevelDataContext,
} from "./UserLevelDataContext";
import AttributeContextProvider, { AttributeContext } from "./AttributeContext";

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
