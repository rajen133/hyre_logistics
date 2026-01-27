import { lazy } from "react";

const EditVendorPage = lazy(() => import("./EditVendorPage"));
const VendorPage = lazy(() => import("./VendorPage"));
const EditCourierRatePage = lazy(() => import("./EditCourierRatePage"));
const ViewCourierRatePage = lazy(() => import("./ViewCourierRatePage"));

export { VendorPage, EditVendorPage, EditCourierRatePage, ViewCourierRatePage };
