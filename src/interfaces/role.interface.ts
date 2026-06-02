import { UserType } from "./enum.interface";

export enum FeatureEnum {
  DASHBOARD = "dashboard",
  PROFILE = "profile",
  ROLE_MANAGEMENT = "role_management",
  USER_MANAGEMENT = "user_management",
  CUSTOMER_MANAGEMENT = "customer_management",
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
  HUME = "hume",
  CONSIGNEE = "consignee",
}

export enum AccessPolicyEnum {
  NONE = "none",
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
  CUSTOMER_MANAGEMENT = "customers",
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
  READ_CUSTOMER_DETAIL = "readCustomerDetail",
  READ_CUSTOMER_TRANSACTIONS = "readCustomerTransactions",
  READ_CUSTOMER_ORDERS = "readCustomerOrders",
  READ_CUSTOMER_REVIEWS = "readCustomerReviews",
  READ_TRANSACTIONS = "readTransactions",
  READ_ORDERS = "readOrders",
  READ_KYC_DETAIL = "readKycDetail",
  READ_ROLES = "readRoles",
  READ_VENDOR_DETAIL = "readVendorDetail",
  READ_VENDOR_TRANSACTIONS = "readVendorTransactions",
  READ_VENDOR_ORDERS = "readVendorOrders",
  READ_VENDOR_REVIEWS = "readVendorReviews",
  READ_NOTIFICATIONS = "readNotifications",
  UPDATE_NOTIFICATIONS = "updateNotifications",
  DELETE_NOTIFICATIONS = "deleteNotifications",
  READ_HUME_TEMPLATES = "readHumeTemplates",
  MANAGE_HUME_TEMPLATES = "manageHumeTemplates",
  READ_HUME_CONTACT_LISTS = "readHumeContactLists",
  MANAGE_HUME_CONTACT_LISTS = "manageHumeContactLists",
  READ_HUME_CONTACTS = "readHumeContacts",
  MANAGE_HUME_CONTACTS = "manageHumeContacts",
  READ_HUME_SEGMENTS = "readHumeSegments",
  MANAGE_HUME_SEGMENTS = "manageHumeSegments",
  READ_HUME_CAMPAIGNS = "readHumeCampaigns",
  MANAGE_HUME_CAMPAIGNS = "manageHumeCampaigns",
  READ_HUME_MESSAGES = "readHumeMessages",
  MANAGE_HUME_MESSAGES = "manageHumeMessages",
  READ_HUME_ACTION_MAPPINGS = "readHumeActionMappings",
  MANAGE_HUME_ACTION_MAPPINGS = "manageHumeActionMappings",
  READ_HUME_SENDER_ADDRESSES = "readHumeSenderAddresses",
  MANAGE_HUME_SENDER_ADDRESSES = "manageHumeSenderAddresses",
  READ_PROFILE = "readProfile",
  EDIT_PROFILE = "editProfile",
  UPDATE_SYSTEM_SETTINGS = "updateSystemSettings",
  READ_DYNAMIC_LISTS = "readDynamicLists",
  MANAGE_DYNAMIC_LISTS = "manageDynamicLists",
  CREATE_ROLE = "createRole",
  UPDATE_ROLE = "updateRole",
  READ_ROLE_DETAIL = "readRoleDetail",
  DELETE_ROLE = "deleteRole",
  PUBLISH_ROLE_TEMPLATE = "publishRoleTemplate",
  CREATE_USER = "createUser",
  DELETE_USER = "deleteUser",
  CREATE_VENDOR = "createVendor",
  UPDATE_VENDOR = "updateVendor",
  DELETE_VENDOR = "deleteVendor",
  TOGGLE_VENDOR_ACTIVE = "toggleVendorActive",
  MANAGE_VENDOR_DOMAIN = "manageVendorDomain",
  UPDATE_VENDOR_TAX_CLEARANCE = "updateVendorTaxClearance",
  TOGGLE_VENDOR_FEATURED = "toggleVendorFeatured",
  MANAGE_USERS = "manageUsers",
  TOGGLE_USER_ACTIVE = "toggleUserActive",
  CREATE_STAFF = "createStaff",
  UPDATE_STAFF = "updateStaff",
  READ_STAFF = "readStaff",
  READ_STAFF_DETAIL = "readStaffDetail",
  DELETE_STAFF = "deleteStaff",
  TOGGLE_STAFF_ACTIVE = "toggleStaffActive",
  CREATE_DESIGNATION = "createDesignation",
  UPDATE_DESIGNATION = "updateDesignation",
  READ_DESIGNATIONS = "readDesignations",
  READ_DESIGNATION_DETAIL = "readDesignationDetail",
  DELETE_DESIGNATION = "deleteDesignation",
  TOGGLE_DESIGNATION_ACTIVE = "toggleDesignationActive",
  CREATE_DELIVERY_TYPE = "createDeliveryType",
  UPDATE_DELIVERY_TYPE = "updateDeliveryType",
  READ_DELIVERY_TYPE_DETAIL = "readDeliveryTypeDetail",
  DELETE_DELIVERY_TYPE = "deleteDeliveryType",
  TOGGLE_DELIVERY_TYPE_ACTIVE = "toggleDeliveryTypeActive",
  CREATE_CARRIER = "createCarrier",
  UPDATE_CARRIER = "updateCarrier",
  READ_CARRIER_DETAIL = "readCarrierDetail",
  DELETE_CARRIER = "deleteCarrier",
  TOGGLE_CARRIER_ACTIVE = "toggleCarrierActive",
  CREATE_COMMODITY = "createCommodity",
  UPDATE_COMMODITY = "updateCommodity",
  READ_COMMODITY_DETAIL = "readCommodityDetail",
  DELETE_COMMODITY = "deleteCommodity",
  TOGGLE_COMMODITY_ACTIVE = "toggleCommodityActive",
  CREATE_BADGE = "createBadge",
  UPDATE_BADGE = "updateBadge",
  READ_BADGE_DETAIL = "readBadgeDetail",
  DELETE_BADGE = "deleteBadge",
  TOGGLE_BADGE_ACTIVE = "toggleBadgeActive",
  ATTACH_BADGE_VENDOR = "attachBadgeVendor",
  CREATE_COUPON = "createCoupon",
  UPDATE_COUPON = "updateCoupon",
  READ_COUPON_DETAIL = "readCouponDetail",
  READ_COUPON_USAGE = "readCouponUsage",
  DELETE_COUPON = "deleteCoupon",
  TOGGLE_COUPON_ACTIVE = "toggleCouponActive",
  CREATE_RESTRICTED_GROUP = "createRestrictedGroup",
  UPDATE_RESTRICTED_GROUP = "updateRestrictedGroup",
  READ_RESTRICTED_GROUP_DETAIL = "readRestrictedGroupDetail",
  DELETE_RESTRICTED_GROUP = "deleteRestrictedGroup",
  MANAGE_RESTRICTED_ITEMS = "manageRestrictedItems",
  CREATE_SERVICE_ZONE = "createServiceZone",
  UPDATE_SERVICE_ZONE = "updateServiceZone",
  READ_SERVICE_ZONE_DETAIL = "readServiceZoneDetail",
  DELETE_SERVICE_ZONE = "deleteServiceZone",
  TOGGLE_SERVICE_ZONE_ACTIVE = "toggleServiceZoneActive",
  REORDER_SERVICE_ZONE = "reorderServiceZone",
  PREVIEW_SERVICE_ZONE_ACTION = "previewServiceZoneAction",
  READ_WALLET = "readWallet",
  LOAD_WALLET = "loadWallet",
  READ_SYSTEM_SETTINGS = "readSystemSettings",
  READ_COMMODITIES = "readCommodities",
  READ_COUPONS = "readCoupons",
  APPROVE_WITHDRAW = "approveWithdraw",
  REJECT_WITHDRAW = "rejectWithdraw",
  REQUEST_WITHDRAW = "requestWithdraw",
  READ_WITHDRAW_REQUEST_DETAIL = "readWithdrawRequestDetail",
  SNOOZE_WITHDRAW = "snoozeWithdraw",
  MANAGE_WITHDRAW_ACCOUNT = "manageWithdrawAccount",
  APPROVE_REFUND = "approveRefund",
  REJECT_REFUND = "rejectRefund",
  READ_REFUNDS = "readRefunds",
  READ_REFUND_DETAIL = "readRefundDetail",
  MY_KYC = "myKyc",
  SUBMIT_KYC = "submitKyc",
  UPDATE_KYC = "updateKyc",
  REVIEW_KYC = "reviewKyc",
  REFERRAL_USER = "referralUser",
  READ_DASHBOARD = "readDashboard",
  READ_SUPPORT_MESSAGES = "readSupportMessages",
  SEND_SUPPORT_MESSAGE = "sendSupportMessage",
  UPDATE_SUPPORT_THREAD_STATUS = "updateSupportThreadStatus",
  DELETE_SUPPORT_MESSAGE = "deleteSupportMessage",
  READ_AUDIT_LOG_DETAIL = "readAuditLogDetail",
  READ_TRANSACTION_DETAIL = "readTransactionDetail",
  READ_CONSIGNEES = "readConsignees",
  MANAGE_CONSIGNEES = "manageConsignees",
  FIT_CREATE = "fitCreate",
  FIT_DELIVERY_TYPE = "fitDeliveryType",
  FIT_READ = "fitRead",
  FIT_EDIT = "fitEdit",
  WALLET_TRANSACTIONS = "walletTransactions",
  WITHDRAW_REQUESTS = "withdrawRequests",
  REFUNDS = "refunds",
  CALCULATE_COURIER_RATE = "calculateCourierRate",
  CREATE_ORDER = "createOrder",
  UPDATE_ORDER = "updateOrder",
  ACCEPT_ORDER = "acceptOrder",
  REJECT_ORDER = "rejectOrder",
  CANCEL_ORDER = "cancelOrder",
  APPLY_ORDER_COUPON = "applyOrderCoupon",
  PACKAGE_DETAIL = "packageDetail",
  PACKAGE_LIST = "packageList",
  READ_ORDER_NEXT_CTA = "readOrderNextCta",
  UPDATE_ORDER_TIMELINE = "updateOrderTimeline",
  ROLLBACK_ORDER_STATUS = "rollbackOrderStatus",
  ASSIGN_PICKUP_AGENT = "assignPickupAgent",
  MARK_ORDER_DELIVERED = "markOrderDelivered",
  MAKE_CASH_PAYMENT = "makeCashPayment",
  MANAGE_ORDER_CHARGES = "manageOrderCharges",
  MANAGE_ORDER_MEDIA = "manageOrderMedia",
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
  READ_CUSTOMERS = "read_customers",
  READ_CUSTOMER_DETAIL = "read_customer_detail",
  READ_CUSTOMER_TRANSACTIONS = "read_customer_transactions",
  READ_CUSTOMER_ORDERS = "read_customer_orders",
  READ_CUSTOMER_REVIEWS = "read_customer_reviews",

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
  READ_VENDOR_TRANSACTIONS = "read_vendor_transactions",
  READ_VENDOR_ORDERS = "read_vendor_orders",
  READ_VENDOR_REVIEWS = "read_vendor_reviews",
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

  // Hume
  READ_HUME_TEMPLATES = "read_hume_templates",
  MANAGE_HUME_TEMPLATES = "manage_hume_templates",
  READ_HUME_CONTACT_LISTS = "read_hume_contact_lists",
  MANAGE_HUME_CONTACT_LISTS = "manage_hume_contact_lists",
  READ_HUME_CONTACTS = "read_hume_contacts",
  MANAGE_HUME_CONTACTS = "manage_hume_contacts",
  READ_HUME_SEGMENTS = "read_hume_segments",
  MANAGE_HUME_SEGMENTS = "manage_hume_segments",
  READ_HUME_CAMPAIGNS = "read_hume_campaigns",
  MANAGE_HUME_CAMPAIGNS = "manage_hume_campaigns",
  READ_HUME_MESSAGES = "read_hume_messages",
  MANAGE_HUME_MESSAGES = "manage_hume_messages",
  READ_HUME_ACTION_MAPPINGS = "read_hume_action_mappings",
  MANAGE_HUME_ACTION_MAPPINGS = "manage_hume_action_mappings",
  READ_HUME_SENDER_ADDRESSES = "read_hume_sender_addresses",
  MANAGE_HUME_SENDER_ADDRESSES = "manage_hume_sender_addresses",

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
  isVisibleForAssignment?: boolean;
  isActive?: boolean;
  slug?: string;
  vendor?: string;
  templateRole?: string;
  templateCloneSource?: string;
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
