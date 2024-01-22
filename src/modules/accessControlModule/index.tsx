import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum } from "interfaces";

import {
  EditUserLevelPage,
  UserLevelPage,
  AssignPermissionPage,
} from "./pages";
import ContextProvider from "./context";

function Index() {
  return (
    <Route path="/platform-settings" Component={ContextProvider}>
      <Route path={"user-levels"}>
        <Route path={"assign-permission"} element={<AssignPermissionPage />} />
        <Route path={"create"} element={<EditUserLevelPage />} />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={<EditUserLevelPage />}
        />
        <Route path={""} element={<UserLevelPage />} />
      </Route>
    </Route>
  );
}

export default Index;
