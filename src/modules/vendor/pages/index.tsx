import { lazy } from "react";

const EditVendorPage = lazy(() => import("./EditVendorPage"));
const VendorPage = lazy(() => import("./VendorPage"));
const EditCourierRatePage = lazy(() => import("./EditCourierRatePage"));
const ViewCourierRatePage = lazy(() => import("./ViewCourierRatePage"));
const CourierRateValidityAlertPage = lazy(() => import("./CourierRateValidityAlertPage"));
const RatePriorityPage = lazy(() => import("./RatePriorityPage"));

export {
  VendorPage,
  EditVendorPage,
  EditCourierRatePage,
  ViewCourierRatePage,
  CourierRateValidityAlertPage,
  RatePriorityPage,
};
