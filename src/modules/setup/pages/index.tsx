import { lazy } from "react";

const DeliveryTypePage = lazy(() => import("./DeliveryTypePage"));
const BadgePage = lazy(() => import("./BadgePage"));
const EditBadgePage = lazy(() => import("./EditBadgePage"));
const EditDeliveryTypePage = lazy(() => import("./EditDeliveryTypePage"));
const EditCouponPage = lazy(() => import("./EditCouponPage"));
const CouponPage = lazy(() => import("./CouponPage"));

export {
  EditCouponPage,
  CouponPage,
  DeliveryTypePage,
  EditDeliveryTypePage,
  BadgePage,
  EditBadgePage,
};
