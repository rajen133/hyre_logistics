import React from "react";

import NoticeContextProvider, { NoticeContext } from "./NoticeDataContext";
import SMSDataContextProvider, { SMSDataContext } from "./SMSDataContext";
import NotificationDataContextProvider, {
  NotificationContext,
} from "./NotificationDataContext";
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
