import { FeatureEnum, PermissionEnum, UserType } from "interfaces";
import { AccessMatchMode, type AccessRequirement } from "utils";

export const ADMIN_USER_TYPES = [UserType.HYRE];
export const VENDOR_USER_TYPES = [
  UserType.INTERNATIONAL_CARGO_VENDOR,
  UserType.DOMESTIC_LOGISTIC_VENDOR,
];
export const ADMIN_AND_VENDOR_USER_TYPES = [...ADMIN_USER_TYPES, ...VENDOR_USER_TYPES];
export const ALL_WORKSPACE_USER_TYPES = [...ADMIN_AND_VENDOR_USER_TYPES, UserType.USER];

const adminFeature = (feature: FeatureEnum): AccessRequirement => ({
  userTypes: ADMIN_USER_TYPES,
  features: [feature],
});

const workspaceFeature = (feature: FeatureEnum): AccessRequirement => ({
  userTypes: ADMIN_AND_VENDOR_USER_TYPES,
  features: [feature],
});

const adminPermission = (permission: PermissionEnum): AccessRequirement => ({
  userTypes: ADMIN_USER_TYPES,
  permissions: [permission],
});

const adminOrVendorPermission = (permission: PermissionEnum): AccessRequirement => ({
  userTypes: ADMIN_AND_VENDOR_USER_TYPES,
  permissions: [permission],
});

export const ACCESS_REQUIREMENTS = {
  adminOnly: { userTypes: ADMIN_USER_TYPES } satisfies AccessRequirement,
  vendorOnly: { userTypes: VENDOR_USER_TYPES } satisfies AccessRequirement,
  adminOrVendor: { userTypes: ADMIN_AND_VENDOR_USER_TYPES } satisfies AccessRequirement,
  userOnly: { userTypes: [UserType.USER] } satisfies AccessRequirement,
  allAuthenticated: { userTypes: ALL_WORKSPACE_USER_TYPES } satisfies AccessRequirement,
  support: {
    anyOf: [
      { userTypes: [UserType.USER] },
      {
        userTypes: ADMIN_AND_VENDOR_USER_TYPES,
        permissions: [PermissionEnum.READ_SUPPORT_THREADS],
      },
    ],
  } satisfies AccessRequirement,
  apps: adminFeature(FeatureEnum.APPS),
  appLauncher: {
    userTypes: ADMIN_USER_TYPES,
    permissions: [PermissionEnum.READ_APPS],
  } satisfies AccessRequirement,
  financialManagement: workspaceFeature(FeatureEnum.FINANCIAL_MANAGEMENT),
  orderManagement: workspaceFeature(FeatureEnum.ORDER_MANAGEMENT),
  customerSupport: workspaceFeature(FeatureEnum.CUSTOMER_SUPPORT),
  auditLog: adminOrVendorPermission(PermissionEnum.READ_AUDIT_LOGS),
  vendorManagement: adminPermission(PermissionEnum.READ_VENDORS),
  roleManagement: adminOrVendorPermission(PermissionEnum.READ_ROLES),
  userManagement: adminOrVendorPermission(PermissionEnum.READ_USERS),
  courierRate: adminPermission(PermissionEnum.READ_COURIER_RATES),
  deliveryType: adminPermission(PermissionEnum.READ_DELIVERY_TYPES),
  carrier: adminPermission(PermissionEnum.READ_CARRIERS),
  commodity: adminPermission(PermissionEnum.READ_COMMODITIES),
  serviceZone: adminPermission(PermissionEnum.READ_SERVICE_ZONES),
  restrictedGroup: adminPermission(PermissionEnum.READ_RESTRICTED_GROUPS),
  badge: adminPermission(PermissionEnum.READ_BADGES),
  coupon: adminPermission(PermissionEnum.READ_COUPONS),
  systemSettings: adminPermission(PermissionEnum.READ_SYSTEM_SETTINGS),
  notificationManagement: workspaceFeature(FeatureEnum.NOTIFICATION),
  kycManagement: adminPermission(PermissionEnum.READ_KYC_REQUESTS),
  referralManagement: adminPermission(PermissionEnum.READ_REFERRALS),
  customers: {
    userTypes: ADMIN_USER_TYPES,
    permissions: [PermissionEnum.READ_USERS],
  } satisfies AccessRequirement,
  readTransactions: {
    anyOf: [
      { userTypes: [UserType.USER], permissions: [PermissionEnum.READ_TRANSACTIONS] },
      {
        userTypes: ADMIN_AND_VENDOR_USER_TYPES,
        permissions: [PermissionEnum.READ_TRANSACTIONS],
      },
    ],
  } satisfies AccessRequirement,
  readOrders: {
    anyOf: [
      { userTypes: [UserType.USER], permissions: [PermissionEnum.READ_ORDERS] },
      { userTypes: ADMIN_AND_VENDOR_USER_TYPES, permissions: [PermissionEnum.READ_ORDERS] },
    ],
  } satisfies AccessRequirement,
  readKycDetail: adminPermission(PermissionEnum.READ_KYC_DETAIL),
  readRoles: adminOrVendorPermission(PermissionEnum.READ_ROLES),
  readVendorDetail: adminPermission(PermissionEnum.READ_VENDOR_DETAIL),
  readNotifications: {
    userTypes: ADMIN_AND_VENDOR_USER_TYPES,
    permissions: [PermissionEnum.READ_NOTIFICATIONS],
  } satisfies AccessRequirement,
  createRole: {
    userTypes: ADMIN_USER_TYPES,
    permissions: [PermissionEnum.CREATE_ROLE],
  } satisfies AccessRequirement,
  updateRole: {
    userTypes: ADMIN_AND_VENDOR_USER_TYPES,
    permissions: [PermissionEnum.UPDATE_ROLE],
  } satisfies AccessRequirement,
  readRoleDetail: {
    userTypes: ADMIN_AND_VENDOR_USER_TYPES,
    permissions: [PermissionEnum.READ_ROLE_DETAIL],
  } satisfies AccessRequirement,
  deleteRole: {
    userTypes: ADMIN_AND_VENDOR_USER_TYPES,
    permissions: [PermissionEnum.DELETE_ROLE],
  } satisfies AccessRequirement,
  publishRoleTemplate: {
    userTypes: ADMIN_USER_TYPES,
    permissions: [PermissionEnum.PUBLISH_ROLE_TEMPLATE],
  } satisfies AccessRequirement,
  createUser: {
    userTypes: ADMIN_AND_VENDOR_USER_TYPES,
    permissions: [PermissionEnum.CREATE_USER, PermissionEnum.READ_ROLES],
    match: AccessMatchMode.ALL,
  } satisfies AccessRequirement,
  createVendor: adminPermission(PermissionEnum.CREATE_VENDOR),
  updateVendor: adminPermission(PermissionEnum.UPDATE_VENDOR),
  deleteVendor: adminPermission(PermissionEnum.DELETE_VENDOR),
  toggleVendorActive: adminPermission(PermissionEnum.TOGGLE_VENDOR_ACTIVE),
  manageVendorDomain: adminPermission(PermissionEnum.UPDATE_VENDOR_DOMAIN),
  manageUsers: {
    anyOf: [
      {
        userTypes: ADMIN_AND_VENDOR_USER_TYPES,
        permissions: [
          PermissionEnum.UPDATE_USER,
          PermissionEnum.READ_USERS,
          PermissionEnum.READ_ROLES,
        ],
        match: AccessMatchMode.ALL,
      },
      {
        userTypes: ADMIN_AND_VENDOR_USER_TYPES,
        permissions: [
          PermissionEnum.ASSIGN_USER_ROLE,
          PermissionEnum.READ_USERS,
          PermissionEnum.READ_ROLES,
        ],
        match: AccessMatchMode.ALL,
      },
      {
        userTypes: ADMIN_AND_VENDOR_USER_TYPES,
        permissions: [
          PermissionEnum.UPDATE_USER_EMAIL,
          PermissionEnum.READ_USERS,
          PermissionEnum.READ_ROLES,
        ],
        match: AccessMatchMode.ALL,
      },
    ],
  } satisfies AccessRequirement,
  toggleUserActive: {
    userTypes: ADMIN_AND_VENDOR_USER_TYPES,
    permissions: [PermissionEnum.TOGGLE_USER_ACTIVE],
  } satisfies AccessRequirement,
  createDeliveryType: adminPermission(PermissionEnum.CREATE_DELIVERY_TYPE),
  updateDeliveryType: adminPermission(PermissionEnum.UPDATE_DELIVERY_TYPE),
  deleteDeliveryType: adminPermission(PermissionEnum.DELETE_DELIVERY_TYPE),
  toggleDeliveryTypeActive: adminPermission(PermissionEnum.TOGGLE_DELIVERY_TYPE_ACTIVE),
  createCarrier: adminPermission(PermissionEnum.CREATE_CARRIER),
  updateCarrier: adminPermission(PermissionEnum.UPDATE_CARRIER),
  deleteCarrier: adminPermission(PermissionEnum.DELETE_CARRIER),
  toggleCarrierActive: adminPermission(PermissionEnum.TOGGLE_CARRIER_ACTIVE),
  createCommodity: adminPermission(PermissionEnum.CREATE_COMMODITY),
  updateCommodity: adminPermission(PermissionEnum.UPDATE_COMMODITY),
  deleteCommodity: adminPermission(PermissionEnum.DELETE_COMMODITY),
  toggleCommodityActive: adminPermission(PermissionEnum.TOGGLE_COMMODITY_ACTIVE),
  createBadge: adminPermission(PermissionEnum.CREATE_BADGE),
  updateBadge: adminPermission(PermissionEnum.UPDATE_BADGE),
  deleteBadge: adminPermission(PermissionEnum.DELETE_BADGE),
  toggleBadgeActive: adminPermission(PermissionEnum.TOGGLE_BADGE_ACTIVE),
  createCoupon: adminPermission(PermissionEnum.CREATE_COUPON),
  updateCoupon: adminPermission(PermissionEnum.UPDATE_COUPON),
  deleteCoupon: adminPermission(PermissionEnum.DELETE_COUPON),
  toggleCouponActive: adminPermission(PermissionEnum.TOGGLE_COUPON_ACTIVE),
  createRestrictedGroup: adminPermission(PermissionEnum.CREATE_RESTRICTED_GROUP),
  updateRestrictedGroup: adminPermission(PermissionEnum.UPDATE_RESTRICTED_GROUP),
  deleteRestrictedGroup: adminPermission(PermissionEnum.DELETE_RESTRICTED_GROUP),
  manageRestrictedItems: adminPermission(PermissionEnum.MANAGE_RESTRICTED_ITEMS),
  createServiceZone: adminPermission(PermissionEnum.CREATE_SERVICE_ZONE),
  updateServiceZone: adminPermission(PermissionEnum.UPDATE_SERVICE_ZONE),
  deleteServiceZone: adminPermission(PermissionEnum.DELETE_SERVICE_ZONE),
  toggleServiceZoneActive: adminPermission(PermissionEnum.TOGGLE_SERVICE_ZONE_ACTIVE),
  reorderServiceZone: adminPermission(PermissionEnum.UPDATE_SERVICE_ZONE_POSITION),
  readWallet: {
    anyOf: [
      { userTypes: [UserType.USER], permissions: [PermissionEnum.READ_WALLET] },
      {
        userTypes: ADMIN_AND_VENDOR_USER_TYPES,
        permissions: [PermissionEnum.READ_WALLET],
      },
    ],
  } satisfies AccessRequirement,
  readSystemSettings: {
    userTypes: ADMIN_USER_TYPES,
    permissions: [PermissionEnum.READ_SYSTEM_SETTINGS],
  } satisfies AccessRequirement,
  readCommodities: {
    userTypes: ADMIN_USER_TYPES,
    permissions: [PermissionEnum.READ_COMMODITIES],
  } satisfies AccessRequirement,
  readCoupons: {
    userTypes: ADMIN_USER_TYPES,
    permissions: [PermissionEnum.READ_COUPONS],
  } satisfies AccessRequirement,
  approveWithdraw: {
    userTypes: ADMIN_USER_TYPES,
    permissions: [PermissionEnum.APPROVE_WITHDRAW],
  } satisfies AccessRequirement,
  rejectWithdraw: {
    userTypes: ADMIN_USER_TYPES,
    permissions: [PermissionEnum.REJECT_WITHDRAW],
  } satisfies AccessRequirement,
  requestWithdraw: {
    userTypes: [UserType.USER],
    permissions: [PermissionEnum.REQUEST_WITHDRAW],
  } satisfies AccessRequirement,
  approveRefund: {
    userTypes: ADMIN_USER_TYPES,
    permissions: [PermissionEnum.APPROVE_REFUND],
  } satisfies AccessRequirement,
  rejectRefund: {
    userTypes: ADMIN_USER_TYPES,
    permissions: [PermissionEnum.REJECT_REFUND],
  } satisfies AccessRequirement,
  myKyc: { userTypes: [UserType.USER] } satisfies AccessRequirement,
  referralUser: { userTypes: [UserType.USER] } satisfies AccessRequirement,
  fitCreate: {
    userTypes: VENDOR_USER_TYPES,
    features: [FeatureEnum.ORDER_MANAGEMENT],
  } satisfies AccessRequirement,
  fitEdit: {
    userTypes: ADMIN_AND_VENDOR_USER_TYPES,
    features: [FeatureEnum.ORDER_MANAGEMENT],
  } satisfies AccessRequirement,
  walletTransactions: {
    anyOf: [
      { userTypes: [UserType.USER] },
      { userTypes: ADMIN_AND_VENDOR_USER_TYPES, features: [FeatureEnum.FINANCIAL_MANAGEMENT] },
    ],
  } satisfies AccessRequirement,
  withdrawRequests: {
    anyOf: [
      { userTypes: [UserType.USER] },
      { userTypes: ADMIN_AND_VENDOR_USER_TYPES, features: [FeatureEnum.FINANCIAL_MANAGEMENT] },
    ],
  } satisfies AccessRequirement,
  refunds: adminFeature(FeatureEnum.FINANCIAL_MANAGEMENT),
} as const;
