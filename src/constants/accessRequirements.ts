import { FeatureEnum, PermissionEnum, UserType } from "interfaces";
import type { AccessRequirement } from "utils";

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

export const ACCESS_REQUIREMENTS = {
  adminOnly: { userTypes: ADMIN_USER_TYPES } satisfies AccessRequirement,
  vendorOnly: { userTypes: VENDOR_USER_TYPES } satisfies AccessRequirement,
  adminOrVendor: { userTypes: ADMIN_AND_VENDOR_USER_TYPES } satisfies AccessRequirement,
  userOnly: { userTypes: [UserType.USER] } satisfies AccessRequirement,
  allAuthenticated: { userTypes: ALL_WORKSPACE_USER_TYPES } satisfies AccessRequirement,
  support: {
    userTypes: [UserType.USER, ...ADMIN_AND_VENDOR_USER_TYPES],
  } satisfies AccessRequirement,
  apps: adminFeature(FeatureEnum.APPS),
  appLauncher: {
    userTypes: ADMIN_USER_TYPES,
    permissions: [PermissionEnum.READ_APPS],
  } satisfies AccessRequirement,
  financialManagement: workspaceFeature(FeatureEnum.FINANCIAL_MANAGEMENT),
  orderManagement: workspaceFeature(FeatureEnum.ORDER_MANAGEMENT),
  customerSupport: workspaceFeature(FeatureEnum.CUSTOMER_SUPPORT),
  auditLog: workspaceFeature(FeatureEnum.AUDIT_LOG),
  vendorManagement: adminFeature(FeatureEnum.VENDOR_MANAGEMENT),
  roleManagement: adminFeature(FeatureEnum.ROLE_MANAGEMENT),
  userManagement: workspaceFeature(FeatureEnum.USER_MANAGEMENT),
  courierRate: adminFeature(FeatureEnum.COURIER_RATE),
  deliveryType: adminFeature(FeatureEnum.DELIVERY_TYPE),
  carrier: adminFeature(FeatureEnum.CARRIER),
  commodity: adminFeature(FeatureEnum.COMMODITY),
  serviceZone: adminFeature(FeatureEnum.SERVICE_ZONE),
  restrictedGroup: adminFeature(FeatureEnum.RESTRICTED_GROUP),
  badge: adminFeature(FeatureEnum.BADGE),
  coupon: adminFeature(FeatureEnum.COUPON),
  systemSettings: adminFeature(FeatureEnum.SYSTEM_SETTINGS),
  notificationManagement: workspaceFeature(FeatureEnum.NOTIFICATION),
  kycManagement: adminFeature(FeatureEnum.KYC),
  referralManagement: adminFeature(FeatureEnum.REFERRAL),
  customers: {
    userTypes: ADMIN_USER_TYPES,
    permissions: [PermissionEnum.READ_USERS],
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
    permissions: [PermissionEnum.CREATE_USER],
  } satisfies AccessRequirement,
  manageUsers: {
    userTypes: ADMIN_AND_VENDOR_USER_TYPES,
    anyOf: [
      { permissions: [PermissionEnum.UPDATE_USER] },
      { permissions: [PermissionEnum.ASSIGN_USER_ROLE] },
      { permissions: [PermissionEnum.UPDATE_USER_EMAIL] },
    ],
  } satisfies AccessRequirement,
  toggleUserActive: {
    userTypes: ADMIN_AND_VENDOR_USER_TYPES,
    permissions: [PermissionEnum.TOGGLE_USER_ACTIVE],
  } satisfies AccessRequirement,
  readWallet: {
    anyOf: [
      { userTypes: [UserType.USER], permissions: [PermissionEnum.READ_WALLET] },
      { userTypes: [UserType.HYRE], permissions: [PermissionEnum.READ_WALLET] },
      {
        userTypes: [UserType.INTERNATIONAL_CARGO_VENDOR],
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
