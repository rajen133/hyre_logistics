import React from "react";
import { Route } from "react-router-dom";

import { AuthWrapper } from "components";
import { ParamsStringEnum, PermissionEnum } from "interfaces";

import { EditNoticePage, NoticePage, SMSPage, EditSMSPage } from "./pages";
import ContextProvider from "./context";

function Index() {
  return (
    <Route path={"notification"} Component={ContextProvider}>
      <Route path="notices">
        <Route
          path={""}
          element={
            <AuthWrapper permission={PermissionEnum.NOTICE_VIEW}>
              <NoticePage />{" "}
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper permission={PermissionEnum.NOTICE_CREATE}>
              <EditNoticePage />{" "}
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper permission={PermissionEnum.NOTICE_UPDATE}>
              <EditNoticePage />{" "}
            </AuthWrapper>
          }
        />
      </Route>
      <Route path="sms">
        <Route
          path={""}
          element={
            <AuthWrapper permission={PermissionEnum.SMS_VIEW}>
              <SMSPage />{" "}
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper permission={PermissionEnum.SMS_CREATE}>
              <EditSMSPage />{" "}
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
