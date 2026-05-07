import { QueryNames, UserType } from "interfaces";

export const PageLinks = {
  deliveryType: {
    list: "/setup/delivery-type",
    create: "/setup/delivery-type/create",
    edit: (id: string) => `/setup/delivery-type/edit/${id}`,
  },
  setup: {
    setting: "/setup/settings",
    auditLog: "/setup/audit-log",
    roles: "/setup/roles",
    roleCreate: (params?: {
      service?: string;
      scope?: string;
      vendorID?: string;
      returnUrl?: string;
    }) => {
      const query = new URLSearchParams();
      if (params?.service) query.set("service", params.service);
      if (params?.scope) query.set("scope", params.scope);
      if (params?.vendorID) query.set("vendorID", params.vendorID);
      if (params?.returnUrl) query.set(QueryNames.RETURN_URL, params.returnUrl);
      const queryString = query.toString();
      return `/setup/roles/create${queryString ? `?${queryString}` : ""}`;
    },
    roleEdit: (
      id: string,
      params?: {
        service?: string;
        scope?: string;
        vendorID?: string;
        returnUrl?: string;
      }
    ) => {
      const query = new URLSearchParams();
      if (params?.service) query.set("service", params.service);
      if (params?.scope) query.set("scope", params.scope);
      if (params?.vendorID) query.set("vendorID", params.vendorID);
      if (params?.returnUrl) query.set(QueryNames.RETURN_URL, params.returnUrl);
      const queryString = query.toString();
      return `/setup/roles/edit/${id}${queryString ? `?${queryString}` : ""}`;
    },
    roleDetail: (
      id: string,
      params?: {
        service?: string;
        scope?: string;
        vendorID?: string;
        returnUrl?: string;
      }
    ) => {
      const query = new URLSearchParams();
      if (params?.service) query.set("service", params.service);
      if (params?.scope) query.set("scope", params.scope);
      if (params?.vendorID) query.set("vendorID", params.vendorID);
      if (params?.returnUrl) query.set(QueryNames.RETURN_URL, params.returnUrl);
      const queryString = query.toString();
      return `/setup/roles/view/${id}${queryString ? `?${queryString}` : ""}`;
    },
    users: "/setup/users",
    create: "/setup/users/create",
    edit: (id: string) => `/setup/users/edit/${id}`,
    customers: "/setup/customers",
    notifications: "/notifications",
    shipmentRequest: "/order/shipment-request",
  },
  badge: {
    list: "/setup/badge",
    create: "/setup/badge/create",
    edit: (id: string) => `/setup/badge/edit/${id}`,
  },
  carrier: {
    list: "/setup/carrier",
    create: "/setup/carrier/create",
    edit: (id: string) => `/setup/carrier/edit/${id}`,
  },
  commodity: {
    list: "/setup/commodity",
    create: "/setup/commodity/create",
    edit: (id: string) => `/setup/commodity/edit/${id}`,
  },
  deliveryLocation: {
    list: "/setup/location",
    regions: (countryId: string) => `/setup/location/${countryId}/regions`,
    subZones: (countryId: string, regionId: string) =>
      `/setup/location/${countryId}/regions/${regionId}/sub-zones`,
    create: "/setup/location/create",
    edit: (id: string) => `/setup/location/edit/${id}`,
  },
  restrictedGroups: {
    list: "/setup/restricted-groups",
  },
  vendor: {
    list: "/vendor",
    create: "/vendor/create",
    courierRate: "/vendor/courier-rate",
    ratePriority: "/vendor/rate-priority",
    courierRateEdit: "/vendor/courier-rate/edit",
    courierRateValidityAlert: "/vendor/courier-rate/validity-alert",
    edit: (id: string) => `/vendor/edit/${id}`,
  },
  coupon: {
    list: "/setup/coupon",
    create: "/setup/coupon/create",
    edit: (id: string) => `/setup/coupon/edit/${id}`,
  },
  activity: {
    list: "/order/activity",
    waybillDetails: "/order/track",
    details: (id: string) => `/order/activity?${QueryNames.ID}=${id}`, // for lg screen
    details_new: (id: string) => `/order/activity/details/${id}`, // for sm screen
  },
  support: {
    list: "/order/support",
    details: (ids: { thread?: string; order?: string; activity?: string }) =>
      `/order/support?${QueryNames.ORDER_ID}=${ids?.order || ""}&${QueryNames.ACTIVITY_ID}=${
        ids?.activity || ""
      }&${QueryNames.THREAD_ID}=${ids?.thread || ""}`, // for lg screen
    details_new: (ids: { thread?: string; order?: string; activity?: string }) =>
      `/order/support/details?${QueryNames.ORDER_ID}=${ids?.order || ""}&${
        QueryNames.ACTIVITY_ID
      }=${ids?.activity || ""}&${QueryNames.THREAD_ID}=${ids?.thread || ""}`, // for sm screen
  },

  order: {
    createFit: "/order/create-fit",
    editFIT: (id: string) => `/order/edit-fit/${id}`,
  },
  dashboard: {
    list: "/dashboard",
    userProfile: (userType: UserType, id: string) => `/user/profile/${userType}/${id}`,
    more: "/more",
  },
  referral: {
    list: "/setup/referral",
    apply: "/setup/referral/apply",
  },
  kyc: {
    list: "/kyc",
    my: "/kyc/my",
    edit: "/kyc/edit",
    editAdmin: (id: string) => `/kyc/edit/${id}`,
    details: (id: string) => `/kyc?${QueryNames.ID}=${id}`, // for lg screen
    details_new: (id: string) => `/kyc/details/${id}`, // for sm screen
  },
  wallet: {
    transaction: "/wallet/transactions",
    paymentStatus: (params: { status: 0 | 1; id?: string; message?: string }) =>
      `/wallet/payment/status?${QueryNames.STATUS}=${params?.status}&${QueryNames.ID}=${params?.id}&${QueryNames.MESSAGE}=${params?.message}`,
    transactionDetails: (id: string) => `/wallet/transactions/details/${id}`,
    withdrawRequest: `/wallet/withdraw-requests`,
    withdrawRequestDetails: (id: string) => `/wallet/withdraw-requests/details/${id}`,
    refund: `/wallet/refunds`,
  },
  auth: {
    login: "/",
    loginOtpVerification: `/login/otp`,
    logout: (user: UserType) => `/?${QueryNames.USER_TYPE}=${user}`,
    googleLoginFailed: "/auth/google/failed",
  },
  apps: {
    root: "/apps",
  },
  hume: {
    root: "/apps/hume",
    dashboard: "/apps/hume/dashboard",
    contactLists: "/apps/hume/contact-lists",
    contactListCreate: "/apps/hume/contact-lists/create",
    contactListDetail: (id: string) => `/apps/hume/contact-lists/${id}`,
    contactListEdit: (id: string) => `/apps/hume/contact-lists/${id}/edit`,
    contactListSegmentCreate: (id: string) => `/apps/hume/contact-lists/${id}/segments/create`,
    contactListSegmentEdit: (listId: string, segmentId: string) =>
      `/apps/hume/contact-lists/${listId}/segments/${segmentId}/edit`,
    contactListSegmentDetail: (listId: string, segmentId: string) =>
      `/apps/hume/contact-lists/${listId}/segments/${segmentId}`,
    campaign: "/apps/hume/campaign",
    campaignCreate: "/apps/hume/campaign/create",
    actions: "/apps/hume/actions",
    actionsCreate: "/apps/hume/actions/create",
    actionsEdit: (id: string) => `/apps/hume/actions/${id}/edit`,
    template: "/apps/hume/template",
    templateCreate: "/apps/hume/template/create",
    templateCreateChannel: (channel: string) => `/apps/hume/template/create/${channel}`,
    templateDetail: (id: string) => `/apps/hume/template/${id}`,
    templateEdit: (id: string) => `/apps/hume/template/${id}/edit`,
    settings: "/apps/hume/settings",
    senderAddress: "/apps/hume/settings/sender-address",
    usage: "/apps/hume/settings/usage",
    reports: "/apps/hume/reports",
  },
};
