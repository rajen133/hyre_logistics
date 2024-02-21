import React from "react";
import { Route } from "react-router-dom";

import { AuthWrapper } from "components";
import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";

import { EditNoticePage, NoticePage, SMSPage, EditSMSPage } from "./pages";
import ContextProvider from "./context";
import { PurchaseSMSPackageModal } from "./modal";

function Index() {
  return (
    <Route path={"notification"} Component={ContextProvider}>
      <Route path="notices">
        <Route
          path={""}
          element={
            <AuthWrapper permission={BusinessPermissionEnum.NOTICE_VIEW}>
              <NoticePage />{" "}
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper permission={BusinessPermissionEnum.NOTICE_CREATE}>
              <EditNoticePage />{" "}
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper permission={BusinessPermissionEnum.NOTICE_UPDATE}>
              <EditNoticePage />{" "}
            </AuthWrapper>
          }
        />
      </Route>
      <Route path="sms">
        <Route
          path={""}
          element={
            <AuthWrapper permission={BusinessPermissionEnum.SMS_VIEW}>
              <SMSPage />{" "}
            </AuthWrapper>
          }
        >
          <Route
            path={"purchase"}
            element={
              <AuthWrapper adminOnly={true}>
                <PurchaseSMSPackageModal />
              </AuthWrapper>
            }
          />
        </Route>
        <Route
          path={"create"}
          element={
            <AuthWrapper permission={BusinessPermissionEnum.SMS_CREATE}>
              <EditSMSPage />{" "}
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
