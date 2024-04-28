import { lazy } from "react";

const EditNoticePage = lazy(() => import("./EditNoticePage"));
const NoticePage = lazy(() => import("./NoticePage"));
const SMSPage = lazy(() => import("./SMSPage"));
const EditSMSPage = lazy(() => import("./EditSMSPage"));
const EditNotificationPage = lazy(() => import("./EditNotificationPage"));
const NotificationPage = lazy(() => import("./NotificationPage"));
const MyNotificationPage = lazy(() => import("./MyNotificationPage"));

export {
  MyNotificationPage,
  EditNoticePage,
  NoticePage,
  SMSPage,
  EditSMSPage,
  NotificationPage,
  EditNotificationPage,
};
