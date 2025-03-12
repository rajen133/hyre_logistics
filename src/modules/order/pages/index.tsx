import { lazy } from "react";

const ShipmentRequestPage = lazy(() => import("./ShipmentRequestPage"));
const ActivityPage = lazy(() => import("./ActivityPage"));
const ActivityDetailsPage = lazy(() => import("./ActivityDetailsPage"));

export { ShipmentRequestPage, ActivityPage, ActivityDetailsPage };
