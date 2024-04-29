import { lazy } from "react";

const ChangePasswordModal = lazy(() => import("./ChangePasswordModal"));
const MyNotificationModal = lazy(() => import("./MyNotificationModal"));
const MyNotificationDetailsModal = lazy(
  () => import("./MyNotificationDetailsModal"),
);

export { ChangePasswordModal, MyNotificationModal, MyNotificationDetailsModal };
