import React from "react";
import { Outlet } from "react-router-dom";

import UserLevelDataContextProvider, {
  UserLevelDataContext,
} from "./UserLevelDataContext";

function ContextProvider() {
  return (
    <UserLevelDataContextProvider>
      <Outlet />
    </UserLevelDataContextProvider>
  );
}
export default ContextProvider;
export { UserLevelDataContext };
