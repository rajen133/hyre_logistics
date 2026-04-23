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
const DeliveryLocationPage = lazy(() => import("./DeliveryLocationPage"));
const DeliveryLocationCountryPage = lazy(() => import("./DeliveryLocationCountryPage"));
const DeliveryLocationRegionPage = lazy(() => import("./DeliveryLocationRegionPage"));
const DeliveryLocationSubZonePage = lazy(() => import("./DeliveryLocationSubZonePage"));
const EditDeliveryLocationPage = lazy(() => import("./EditDeliveryLocationPage"));
const EditSettingPage = lazy(() => import("./EditSettingPage"));
const AuditLogPage = lazy(() => import("./AuditLogPage"));
const RestrictedGroupPage = lazy(() => import("./RestrictedGroupPage"));
const RolePage = lazy(() => import("./RolePage"));
const RoleEditorPage = lazy(() => import("./RoleEditorPage"));

export {
  EditSettingPage,
  CommodityPage,
  EditCommodityPage,
  DeliveryLocationPage,
  DeliveryLocationCountryPage,
  DeliveryLocationRegionPage,
  DeliveryLocationSubZonePage,
  EditDeliveryLocationPage,
  CustomerPage,
  RestrictedGroupPage,
  RolePage,
  RoleEditorPage,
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
  AuditLogPage,
};
