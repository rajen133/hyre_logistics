import React from "react";
import { Route } from "react-router-dom";

import { ParamsStringEnum, RoleTypeEnum } from "interfaces";
import { AuthWrapper } from "components";

import {
  AssignPermissionPage,
  EditUserLevelPage,
  UserLevelPage,
  StudentAttributeManagementPage,
} from "./pages";
import ContextProvider from "./context";

function Index() {
  return (
    <Route path="/platform-settings" Component={ContextProvider}>
      <Route
        path={"student-attribute-management"}
        element={
          <AuthWrapper onlyFor={RoleTypeEnum.ADMIN}>
            <StudentAttributeManagementPage />
          </AuthWrapper>
        }
      />

      <Route path={"user-levels"}>
        <Route
          path={"assign-permission"}
          element={
            <AuthWrapper onlyFor={RoleTypeEnum.ADMIN}>
              <AssignPermissionPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper onlyFor={RoleTypeEnum.ADMIN}>
              <EditUserLevelPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper onlyFor={RoleTypeEnum.ADMIN}>
              <EditUserLevelPage />
            </AuthWrapper>
          }
        />
        <Route
          path={""}
          element={
            <AuthWrapper onlyFor={RoleTypeEnum.ADMIN}>
              <UserLevelPage />
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
