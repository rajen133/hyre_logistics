import { lazy } from "react";

const DashboardPage = lazy(() => import("./DashboardPage"));
const NotificationPage = lazy(() => import("./NotificationPage"));
const MorePage = lazy(() => import("./MorePage"));
const ProfilePage = lazy(() => import("./ProfilePage"));

export { DashboardPage, NotificationPage, MorePage, ProfilePage };
