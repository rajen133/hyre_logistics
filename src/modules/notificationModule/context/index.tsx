import React from "react";
import NoticeContextProvider, { NoticeContext } from "./NoticeDataContext";
import SMSDataContextProvider, { SMSDataContext } from "./SMSDataContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <SMSDataContextProvider>
      <NoticeContextProvider>
        <Outlet />
      </NoticeContextProvider>
    </SMSDataContextProvider>
  );
}
export {
  NoticeContextProvider,
  SMSDataContextProvider,
  NoticeContext,
  SMSDataContext,
};
