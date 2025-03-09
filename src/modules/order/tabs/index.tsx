import { lazy } from "react";

const BiddingTab = lazy(() => import("./BiddingTab"));
const CheckoutTab = lazy(() => import("./CheckoutTab"));
const CourierSelectionTab = lazy(() => import("./CourierSelectionTab"));
const PackageDetailsTab = lazy(() => import("./PackageDetailsTab"));

export { BiddingTab, CheckoutTab, CourierSelectionTab, PackageDetailsTab };
