import React from "react";
import { Route } from "react-router-dom";
import {
  ChangePasswordPage,
  ProfileDetailsPage,
  UserPreferencePage,
} from "./pages";
import { DataContextProvider } from "./context";
import { GeneralPreferenceTab } from "./tabs";
import StudentIdCardPreferenceTab from "./tabs/StudentIdCardPreferenceTab";
import { AuthWrapper } from "components";
import { RoleTypeEnum } from "interfaces";

function Index() {
  return (
    <>
      <Route path="/profile" element={<DataContextProvider />}>
        <Route path={""} element={<ProfileDetailsPage />} />
        <Route path={"change-password"} element={<ChangePasswordPage />} />
        <Route path={"preference"} element={<UserPreferencePage />}>
          <Route path={""} element={<GeneralPreferenceTab />} />
          <Route
            path={"student-id-card"}
            element={
              <AuthWrapper onlyFor={RoleTypeEnum.ADMIN}>
                <StudentIdCardPreferenceTab />
              </AuthWrapper>
            }
          />
        </Route>
      </Route>
    </>
  );
}

export default Index;
