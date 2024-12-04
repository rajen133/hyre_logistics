import { lazy } from "react";

const ChangePasswordModal = lazy(() => import("./ChangePasswordModal"));
const MyNotificationModal = lazy(() => import("./MyNotificationModal"));
const LeaveRequestDetailsModal = lazy(
  () => import("./LeaveRequestDetailsModal"),
);
const MyNotificationDetailsModal = lazy(
  () => import("./MyNotificationDetailsModal"),
);

export {
  ChangePasswordModal,
  MyNotificationModal,
  MyNotificationDetailsModal,
  LeaveRequestDetailsModal,
};
