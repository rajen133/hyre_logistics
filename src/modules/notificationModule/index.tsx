import React from "react";
import { Route } from "react-router-dom";

import { AuthWrapper } from "components";
import {
  BusinessPermissionEnum,
  ParamsStringEnum,
  RoleTypeEnum,
} from "interfaces";

import {
  EditNoticePage,
  EditSMSPage,
  NoticePage,
  SMSPage,
  NotificationPage,
  EditNotificationPage,
  MyNotificationPage,
} from "./pages";
import ContextProvider from "./context";
import { PurchaseSMSPackageModal } from "./modal";

function Index() {
  return (
    <Route path={"notification"} Component={ContextProvider}>
      <Route
        path={""}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.NOTIFICATION_VIEW}
          >
            <NotificationPage />
          </AuthWrapper>
        }
      />
      <Route path={"my-notification"} element={<MyNotificationPage />} />
      <Route
        path={"create"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.NOTIFICATION_CREATE}
          >
            <EditNotificationPage />
          </AuthWrapper>
        }
      />

      <Route path="notices">
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.NOTICE_VIEW}
            >
              <NoticePage />{" "}
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.NOTICE_CREATE}
            >
              <EditNoticePage />{" "}
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.NOTICE_UPDATE}
            >
              <EditNoticePage />{" "}
            </AuthWrapper>
          }
        />
      </Route>
      <Route path="sms">
        <Route
          path={""}
          element={
            <AuthWrapper business_permission={BusinessPermissionEnum.SMS_VIEW}>
              <SMSPage />{" "}
            </AuthWrapper>
          }
        >
          <Route
            path={"purchase"}
            element={
              <AuthWrapper onlyFor={RoleTypeEnum.ADMIN}>
                <PurchaseSMSPackageModal />
              </AuthWrapper>
            }
          />
        </Route>
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.SMS_CREATE}
            >
              <EditSMSPage />{" "}
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
