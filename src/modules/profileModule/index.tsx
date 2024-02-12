import React from "react";
import { Route } from "react-router-dom";
import {
  ChangePasswordPage,
  ProfileDetailsPage,
  UserPreferencePage,
} from "./pages";
import { DataContextProvider } from "./context";

function Index() {
  return (
    <>
      <Route path="/profile" element={<DataContextProvider />}>
        <Route path={""} element={<ProfileDetailsPage />} />
        <Route path={"change-password"} element={<ChangePasswordPage />} />
        <Route path={"preference"} element={<UserPreferencePage />} />
      </Route>
    </>
  );
}

export default Index;
