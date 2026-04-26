import { UserType } from "./enum.interface";

export enum FeatureEnum {
  DASHBOARD = "dashboard",
  PROFILE = "profile",
  ROLE_MANAGEMENT = "role_management",
  USER_MANAGEMENT = "user_management",
  FINANCIAL_MANAGEMENT = "financial_management",
  ORDER_MANAGEMENT = "order_management",
  CUSTOMER_SUPPORT = "customer_support",
  AUDIT_LOG = "audit_log",
  VENDOR_MANAGEMENT = "vendor_management",
  STAFF_MANAGEMENT = "staff_management",
  DESIGNATION_MANAGEMENT = "designation_management",
  COURIER_RATE = "courier_rate",
  DELIVERY_TYPE = "delivery_type",
  CARRIER = "carrier",
  COMMODITY = "commodity",
  SERVICE_ZONE = "service_zone",
  RESTRICTED_GROUP = "restricted_group",
  BADGE = "badge",
  KYC = "kyc",
  COUPON = "coupon",
  SYSTEM_SETTINGS = "system_settings",
  REFERRAL = "referral",
  NOTIFICATION = "notification",
  APPS = "apps",
  CONSIGNEE = "consignee",
}

export enum AccessPolicyEnum {
  ADMIN_ONLY = "adminOnly",
  VENDOR_ONLY = "vendorOnly",
  ADMIN_OR_VENDOR = "adminOrVendor",
  USER_ONLY = "userOnly",
  ALL_AUTHENTICATED = "allAuthenticated",
  SUPPORT = "support",
  APPS = "apps",
  APP_LAUNCHER = "appLauncher",
  FINANCIAL_MANAGEMENT = "financialManagement",
  ORDER_MANAGEMENT = "orderManagement",
  CUSTOMER_SUPPORT = "customerSupport",
  AUDIT_LOG = "auditLog",
  VENDOR_MANAGEMENT = "vendorManagement",
  ROLE_MANAGEMENT = "roleManagement",
  USER_MANAGEMENT = "userManagement",
  COURIER_RATE = "courierRate",
  DELIVERY_TYPE = "deliveryType",
  CARRIER = "carrier",
  COMMODITY = "commodity",
  SERVICE_ZONE = "serviceZone",
  RESTRICTED_GROUP = "restrictedGroup",
  BADGE = "badge",
  COUPON = "coupon",
  SYSTEM_SETTINGS = "systemSettings",
  NOTIFICATION_MANAGEMENT = "notificationManagement",
  KYC_MANAGEMENT = "kycManagement",
  REFERRAL_MANAGEMENT = "referralManagement",
  CUSTOMERS = "customers",
  READ_TRANSACTIONS = "readTransactions",
  READ_ORDERS = "readOrders",
  READ_KYC_DETAIL = "readKycDetail",
  READ_ROLES = "readRoles",
  READ_VENDOR_DETAIL = "readVendorDetail",
  READ_NOTIFICATIONS = "readNotifications",
  CREATE_ROLE = "createRole",
  UPDATE_ROLE = "updateRole",
  READ_ROLE_DETAIL = "readRoleDetail",
  DELETE_ROLE = "deleteRole",
  PUBLISH_ROLE_TEMPLATE = "publishRoleTemplate",
  CREATE_USER = "createUser",
  CREATE_VENDOR = "createVendor",
  UPDATE_VENDOR = "updateVendor",
  DELETE_VENDOR = "deleteVendor",
  TOGGLE_VENDOR_ACTIVE = "toggleVendorActive",
  MANAGE_VENDOR_DOMAIN = "manageVendorDomain",
  MANAGE_USERS = "manageUsers",
  TOGGLE_USER_ACTIVE = "toggleUserActive",
  CREATE_DELIVERY_TYPE = "createDeliveryType",
  UPDATE_DELIVERY_TYPE = "updateDeliveryType",
  DELETE_DELIVERY_TYPE = "deleteDeliveryType",
  TOGGLE_DELIVERY_TYPE_ACTIVE = "toggleDeliveryTypeActive",
  CREATE_CARRIER = "createCarrier",
  UPDATE_CARRIER = "updateCarrier",
  DELETE_CARRIER = "deleteCarrier",
  TOGGLE_CARRIER_ACTIVE = "toggleCarrierActive",
  CREATE_COMMODITY = "createCommodity",
  UPDATE_COMMODITY = "updateCommodity",
  DELETE_COMMODITY = "deleteCommodity",
  TOGGLE_COMMODITY_ACTIVE = "toggleCommodityActive",
  CREATE_BADGE = "createBadge",
  UPDATE_BADGE = "updateBadge",
  DELETE_BADGE = "deleteBadge",
  TOGGLE_BADGE_ACTIVE = "toggleBadgeActive",
  CREATE_COUPON = "createCoupon",
  UPDATE_COUPON = "updateCoupon",
  DELETE_COUPON = "deleteCoupon",
  TOGGLE_COUPON_ACTIVE = "toggleCouponActive",
  CREATE_RESTRICTED_GROUP = "createRestrictedGroup",
  UPDATE_RESTRICTED_GROUP = "updateRestrictedGroup",
  DELETE_RESTRICTED_GROUP = "deleteRestrictedGroup",
  MANAGE_RESTRICTED_ITEMS = "manageRestrictedItems",
  CREATE_SERVICE_ZONE = "createServiceZone",
  UPDATE_SERVICE_ZONE = "updateServiceZone",
  DELETE_SERVICE_ZONE = "deleteServiceZone",
  TOGGLE_SERVICE_ZONE_ACTIVE = "toggleServiceZoneActive",
  REORDER_SERVICE_ZONE = "reorderServiceZone",
  READ_WALLET = "readWallet",
  READ_SYSTEM_SETTINGS = "readSystemSettings",
  READ_COMMODITIES = "readCommodities",
  READ_COUPONS = "readCoupons",
  APPROVE_WITHDRAW = "approveWithdraw",
  REJECT_WITHDRAW = "rejectWithdraw",
  REQUEST_WITHDRAW = "requestWithdraw",
  APPROVE_REFUND = "approveRefund",
  REJECT_REFUND = "rejectRefund",
  MY_KYC = "myKyc",
  REFERRAL_USER = "referralUser",
  FIT_CREATE = "fitCreate",
  FIT_READ = "fitRead",
  FIT_EDIT = "fitEdit",
  WALLET_TRANSACTIONS = "walletTransactions",
  WITHDRAW_REQUESTS = "withdrawRequests",
  REFUNDS = "refunds",
}

export enum PermissionEnum {
  // Dashboard
  READ_DASHBOARD = "read_dashboard",

  // Profile
  READ_PROFILE = "read_profile",
  EDIT_PROFILE = "edit_profile",

  // Role Management
  CREATE_ROLE = "create_role",
  UPDATE_ROLE = "update_role",
  READ_ROLES = "read_roles",
  READ_ROLE_DETAIL = "read_role_detail",
  DELETE_ROLE = "delete_role",
  PUBLISH_ROLE_TEMPLATE = "publish_role_template",
  CLONE_ROLE_TEMPLATE = "clone_role_template",

  // User Management
  CREATE_USER = "create_user",
  UPDATE_USER = "update_user",
  READ_USERS = "read_users",
  DELETE_USER = "delete_user",
  ASSIGN_USER_ROLE = "assign_user_role",
  UPDATE_USER_EMAIL = "update_user_email",
  TOGGLE_USER_ACTIVE = "toggle_user_active",

  // Financial Management
  READ_WALLET = "read_wallet",
  LOAD_WALLET = "load_wallet",
  READ_TRANSACTIONS = "read_transactions",
  READ_TRANSACTION_DETAIL = "read_transaction_detail",
  MANAGE_WITHDRAW_ACCOUNT = "manage_withdraw_account",
  REQUEST_WITHDRAW = "request_withdraw",
  READ_WITHDRAW_REQUESTS = "read_withdraw_requests",
  READ_WITHDRAW_REQUEST_DETAIL = "read_withdraw_request_detail",
  APPROVE_WITHDRAW = "approve_withdraw",
  REJECT_WITHDRAW = "reject_withdraw",
  SNOOZE_WITHDRAW = "snooze_withdraw",
  READ_REFUNDS = "read_refunds",
  READ_REFUND_DETAIL = "read_refund_detail",
  APPROVE_REFUND = "approve_refund",
  REJECT_REFUND = "reject_refund",

  // Order Management
  CREATE_ORDER = "create_order",
  CREATE_FIT_ORDER = "create_fit_order",
  READ_FIT_ORDERS = "read_fit_orders",
  READ_ORDERS = "read_orders",
  READ_ORDER_DETAIL = "read_order_detail",
  TRACK_ORDER = "track_order",
  READ_ORDER_NEXT_CTA = "read_order_next_cta",
  UPDATE_ORDER = "update_order",
  ACCEPT_ORDER = "accept_order",
  REJECT_ORDER = "reject_order",
  CANCEL_ORDER = "cancel_order",
  APPLY_ORDER_COUPON = "apply_order_coupon",
  UPDATE_ORDER_TIMELINE = "update_order_timeline",
  ROLLBACK_ORDER_STATUS = "rollback_order_status",
  ASSIGN_PICKUP_AGENT = "assign_pickup_agent",
  MARK_ORDER_DELIVERED = "mark_order_delivered",
  MANAGE_ORDER_CHARGES = "manage_order_charges",
  MANAGE_ORDER_MEDIA = "manage_order_media",
  MAKE_CASH_PAYMENT = "make_cash_payment",

  // Customer Support
  READ_SUPPORT_THREADS = "read_support_threads",
  READ_SUPPORT_MESSAGES = "read_support_messages",
  SEND_SUPPORT_MESSAGE = "send_support_message",
  UPDATE_SUPPORT_THREAD_STATUS = "update_support_thread_status",
  DELETE_SUPPORT_MESSAGE = "delete_support_message",

  // Audit Log
  READ_AUDIT_LOGS = "read_audit_logs",
  READ_AUDIT_LOG_DETAIL = "read_audit_log_detail",

  // Vendor Management
  CREATE_VENDOR = "create_vendor",
  UPDATE_VENDOR = "update_vendor",
  READ_VENDORS = "read_vendors",
  READ_VENDOR_DETAIL = "read_vendor_detail",
  DELETE_VENDOR = "delete_vendor",
  UPDATE_VENDOR_DOMAIN = "update_vendor_domain",
  UPDATE_VENDOR_TAX_CLEARANCE = "update_vendor_tax_clearance",
  TOGGLE_VENDOR_ACTIVE = "toggle_vendor_active",
  TOGGLE_VENDOR_FEATURED = "toggle_vendor_featured",

  // Staff Management
  CREATE_STAFF = "create_staff",
  UPDATE_STAFF = "update_staff",
  READ_STAFF = "read_staff",
  READ_STAFF_DETAIL = "read_staff_detail",
  DELETE_STAFF = "delete_staff",
  TOGGLE_STAFF_ACTIVE = "toggle_staff_active",

  // Designation Management
  CREATE_DESIGNATION = "create_designation",
  UPDATE_DESIGNATION = "update_designation",
  READ_DESIGNATIONS = "read_designations",
  READ_DESIGNATION_DETAIL = "read_designation_detail",
  DELETE_DESIGNATION = "delete_designation",
  TOGGLE_DESIGNATION_ACTIVE = "toggle_designation_active",

  // Courier Rate
  CREATE_COURIER_RATE = "create_courier_rate",
  UPDATE_COURIER_RATE = "update_courier_rate",
  READ_COURIER_RATES = "read_courier_rates",
  READ_COURIER_RATE_DETAIL = "read_courier_rate_detail",
  DELETE_COURIER_RATE = "delete_courier_rate",
  CLONE_COURIER_RATE = "clone_courier_rate",
  TOGGLE_COURIER_RATE_ACTIVE = "toggle_courier_rate_active",
  READ_COURIER_RATE_ALERTS = "read_courier_rate_alerts",
  CALCULATE_COURIER_RATE = "calculate_courier_rate",

  // Delivery Type
  CREATE_DELIVERY_TYPE = "create_delivery_type",
  UPDATE_DELIVERY_TYPE = "update_delivery_type",
  READ_DELIVERY_TYPES = "read_delivery_types",
  READ_DELIVERY_TYPE_DETAIL = "read_delivery_type_detail",
  DELETE_DELIVERY_TYPE = "delete_delivery_type",
  TOGGLE_DELIVERY_TYPE_ACTIVE = "toggle_delivery_type_active",

  // Carrier
  CREATE_CARRIER = "create_carrier",
  UPDATE_CARRIER = "update_carrier",
  READ_CARRIERS = "read_carriers",
  READ_CARRIER_DETAIL = "read_carrier_detail",
  DELETE_CARRIER = "delete_carrier",
  TOGGLE_CARRIER_ACTIVE = "toggle_carrier_active",

  // Commodity
  CREATE_COMMODITY = "create_commodity",
  UPDATE_COMMODITY = "update_commodity",
  READ_COMMODITIES = "read_commodities",
  READ_COMMODITY_DETAIL = "read_commodity_detail",
  DELETE_COMMODITY = "delete_commodity",
  TOGGLE_COMMODITY_ACTIVE = "toggle_commodity_active",

  // Service Zone
  CREATE_SERVICE_ZONE = "create_service_zone",
  UPDATE_SERVICE_ZONE = "update_service_zone",
  READ_SERVICE_ZONES = "read_service_zones",
  READ_SERVICE_ZONE_DETAIL = "read_service_zone_detail",
  DELETE_SERVICE_ZONE = "delete_service_zone",
  TOGGLE_SERVICE_ZONE_ACTIVE = "toggle_service_zone_active",
  UPDATE_SERVICE_ZONE_POSITION = "update_service_zone_position",
  PREVIEW_SERVICE_ZONE_ACTION = "preview_service_zone_action",

  // Restricted Group
  CREATE_RESTRICTED_GROUP = "create_restricted_group",
  UPDATE_RESTRICTED_GROUP = "update_restricted_group",
  READ_RESTRICTED_GROUPS = "read_restricted_groups",
  READ_RESTRICTED_GROUP_DETAIL = "read_restricted_group_detail",
  DELETE_RESTRICTED_GROUP = "delete_restricted_group",
  MANAGE_RESTRICTED_ITEMS = "manage_restricted_items",

  // Badge
  CREATE_BADGE = "create_badge",
  UPDATE_BADGE = "update_badge",
  READ_BADGES = "read_badges",
  READ_BADGE_DETAIL = "read_badge_detail",
  DELETE_BADGE = "delete_badge",
  TOGGLE_BADGE_ACTIVE = "toggle_badge_active",
  ATTACH_BADGE_VENDOR = "attach_badge_vendor",

  // KYC
  SUBMIT_KYC = "submit_kyc",
  UPDATE_KYC = "update_kyc",
  READ_KYC_REQUESTS = "read_kyc_requests",
  READ_KYC_DETAIL = "read_kyc_detail",
  REVIEW_KYC = "review_kyc",

  // Coupon
  CREATE_COUPON = "create_coupon",
  UPDATE_COUPON = "update_coupon",
  READ_COUPONS = "read_coupons",
  READ_COUPON_DETAIL = "read_coupon_detail",
  DELETE_COUPON = "delete_coupon",
  TOGGLE_COUPON_ACTIVE = "toggle_coupon_active",
  READ_COUPON_USAGE = "read_coupon_usage",

  // System Settings
  READ_SYSTEM_SETTINGS = "read_system_settings",
  UPDATE_SYSTEM_SETTINGS = "update_system_settings",
  READ_DYNAMIC_LISTS = "read_dynamic_lists",
  MANAGE_DYNAMIC_LISTS = "manage_dynamic_lists",

  // Referral
  MANAGE_REFERRAL = "manage_referral",
  APPLY_REFERRAL = "apply_referral",
  READ_REFERRALS = "read_referrals",

  // Notification
  NOTIFY_USER = "notify_user",
  READ_NOTIFICATIONS = "read_notifications",
  UPDATE_NOTIFICATIONS = "update_notifications",
  DELETE_NOTIFICATIONS = "delete_notifications",

  // Apps
  READ_APPS = "read_apps",

  // Consignee
  READ_CONSIGNEES = "read_consignees",
  MANAGE_CONSIGNEES = "manage_consignees",

  // Fallback / default permission
  DEFAULT = "default",
}

export type PrivilegeSlug = PermissionEnum | string;
export type PermissionFeatureKey = FeatureEnum | string;

export interface IPermissionDefinition {
  name: string;
  slug: PrivilegeSlug;
  feature: PermissionFeatureKey;
  description: string;
  userType: UserType[];
  implies?: PrivilegeSlug[];
}

export interface IRole {
  _id: string;
  name: string;
  description?: string;
  privileges: PrivilegeSlug[];
  userType: Exclude<UserType, UserType.USER | UserType.NONE>;
  isMutable?: boolean;
  isSeed?: boolean;
  isTemplate?: boolean;
  isAssignableToNewVendors?: boolean;
  isPublishedToVendors?: boolean;
  isActive?: boolean;
  slug?: string;
  vendor?: string;
  templateRole?: string;
  userCount?: number;
}

export interface IRoleFormValues {
  _id?: string;
  slug?: string;
  name: string;
  description: string;
  privileges: PrivilegeSlug[];
  userType: Exclude<UserType, UserType.USER | UserType.NONE>;
  vendor?: string;
  isTemplate?: boolean;
  templateRole?: string;
  isAssignableToNewVendors?: boolean;
  isPublishedToVendors?: boolean;
  applyToAllVendors?: boolean;
}
