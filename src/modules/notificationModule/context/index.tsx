import React, { lazy } from "react";
const NoticeContextProvider = lazy(() => import("./NoticeDataContext"));
const SMSDataContextProvider = lazy(() => import("./SMSDataContext"));
const NotificationDataContextProvider = lazy(
  () => import("./NotificationDataContext"),
);

import { NoticeContext } from "./NoticeDataContext";
import { SMSDataContext } from "./SMSDataContext";
import { NotificationContext } from "./NotificationDataContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <SMSDataContextProvider>
      <NoticeContextProvider>
        <NotificationDataContextProvider>
          <Outlet />
        </NotificationDataContextProvider>
      </NoticeContextProvider>
    </SMSDataContextProvider>
  );
}
export {
  NoticeContextProvider,
  SMSDataContextProvider,
  NotificationDataContextProvider,
  NoticeContext,
  SMSDataContext,
  NotificationContext,
};
