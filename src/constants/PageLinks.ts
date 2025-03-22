import { ParamsNames } from "interfaces";

export const PageLinks = {
  deliveryType: {
    list: "/setup/delivery-type",
    create: "/setup/delivery-type/create",
    edit: (id: string) => `/setup/delivery-type/edit/${id}`,
  },
  badge: {
    list: "/setup/badge",
    create: "/setup/badge/create",
    edit: (id: string) => `/setup/badge/edit/${id}`,
  },
  vendor: {
    list: "/vendor",
    create: "/vendor/create",
    courierRate: "/vendor/courier-rate",
    edit: (id: string) => `/vendor/edit/${id}`,
  },
  coupon: {
    list: "/setup/coupon",
    create: "/setup/coupon/create",
    edit: (id: string) => `/setup/coupon/edit/${id}`,
  },
  parcel: {
    list: "/parcel",
  },
  activity: {
    list: "/order/activity",
    details: (id: string) => `/order/activity/${id}`, // for lg screen
    details_new: (id: string) => `/order/activity/details/${id}`, // for sm screen
  },
  shipmentRequest: {
    create: "/order/shipment-request",
  },
  order: {
    createFit: "/order/create-fit",
  },
  dashboard: {
    list: "/dashboard",
  },
  referral: {
    list: "/setup/referral",
    apply: "/setup/referral/apply",
  },
  kyc: {
    list: "/kyc",
    my: "/kyc/my",
    edit: "/kyc/edit",
    details: (id: string) => `/kyc/${id}`, // for lg screen
    details_new: (id: string) => `/kyc/details/${id}`, // for sm screen
  },
  wallet: {
    transaction: "/wallet/transactions",
    transactionDetails: (id: string) => `/wallet/transactions/details/${id}`,
  },
  auth: {
    login: "/",
    loginOtpVerification: `/login/otp`,
  },
};
