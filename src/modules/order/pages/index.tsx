import { lazy } from "react";

const ActivityPage = lazy(() => import("./ActivityPage"));
const ActivityDetailsPage = lazy(() => import("./ActivityDetailsPage"));
const EditFITPage = lazy(() => import("./EditFITPage"));
const SupportPage = lazy(() => import("./SupportPage"));
const SupportChatPage = lazy(() => import("./SupportChatPage"));
const WayBillDetailsPage = lazy(() => import("./WayBillDetailsPage"));
const NewRequestPage = lazy(() => import("./NewRequestPage"));

export {
  NewRequestPage,
  WayBillDetailsPage,
  ActivityPage,
  ActivityDetailsPage,
  EditFITPage,
  SupportChatPage,
  SupportPage,
};
