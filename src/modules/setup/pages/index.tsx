import { lazy } from "react";

const DeliveryTypePage = lazy(() => import("./DeliveryTypePage"));
const BadgePage = lazy(() => import("./BadgePage"));
const EditBadgePage = lazy(() => import("./EditBadgePage"));
const CarrierPage = lazy(() => import("./CarrierPage"));
const EditCarrierPage = lazy(() => import("./EditCarrierPage"));
const EditDeliveryTypePage = lazy(() => import("./EditDeliveryTypePage"));
const EditCouponPage = lazy(() => import("./EditCouponPage"));
const CouponPage = lazy(() => import("./CouponPage"));
const ReferralPage = lazy(() => import("./ReferralPage"));
const ApplyReferralsPage = lazy(() => import("./ApplyReferralsPage"));
const UserPage = lazy(() => import("./UserPage"));
const EditUserForm = lazy(() => import("./EditUserForm"));
const CustomerPage = lazy(() => import("./CustomerPage"));
const CommodityPage = lazy(() => import("./CommodityPage"));
const EditCommodityPage = lazy(() => import("./EditCommodityPage"));
const EditSettingPage = lazy(() => import("./EditSettingPage"));
const RestrictedGroupPage = lazy(() => import("./RestrictedGroupPage"));

export {
  EditSettingPage,
  CommodityPage,
  EditCommodityPage,
  CustomerPage,
  RestrictedGroupPage,
  UserPage,
  EditUserForm,
  EditCouponPage,
  CouponPage,
  DeliveryTypePage,
  EditDeliveryTypePage,
  BadgePage,
  EditBadgePage,
  CarrierPage,
  EditCarrierPage,
  ReferralPage,
  ApplyReferralsPage,
};
