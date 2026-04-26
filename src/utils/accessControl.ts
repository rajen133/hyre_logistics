import { UserType } from "interfaces/enum.interface";
import { AccessPolicyEnum, FeatureEnum, PermissionEnum } from "interfaces/role.interface";
import type { IUser } from "interfaces/user.interface";

export const DEFAULT_ACCESS_DENIED_MESSAGE = "You don't have permission to perform this action.";

export enum AccessMatchMode {
  ANY = "any",
  ALL = "all",
}

export enum AccessBehavior {
  HIDE = "hide",
  DISABLED_ONLY = "disabledOnly",
  CLICK_MESSAGE = "clickMessage",
}

export interface AccessRequirement {
  userTypes?: UserType[];
  features?: FeatureEnum[];
  permissions?: PermissionEnum[];
  anyOf?: AccessRequirement[];
  match?: AccessMatchMode;
}

export type AccessPolicy = AccessPolicyEnum;
export type AccessRequirementLike = AccessRequirement | AccessPolicy;

export interface AccessRequirementInput {
  userTypes?: UserType[] | UserType;
  features?: FeatureEnum[];
  permissions?: PermissionEnum[];
  anyOf?: AccessRequirementInput[];
  match?: AccessMatchMode;
}

export const normalizeUserTypes = (userTypes?: UserType[] | UserType): UserType[] => {
  if (!userTypes) return [];
  return Array.isArray(userTypes) ? userTypes : [userTypes];
};

export const toAccessRequirement = (
  requirement?: AccessRequirementInput | AccessPolicy | null,
  fallbackUserTypes?: UserType[] | UserType
): AccessRequirementLike => {
  if (typeof requirement === "string") {
    return requirement;
  }

  return {
    userTypes: normalizeUserTypes(requirement?.userTypes ?? fallbackUserTypes),
    features: requirement?.features ?? [],
    permissions: requirement?.permissions ?? [],
    anyOf: requirement?.anyOf?.map((item) => toAccessRequirement(item) as AccessRequirement),
    match: requirement?.match ?? AccessMatchMode.ANY,
  };
};

export const FEATURE_PERMISSION_MAP: Record<FeatureEnum, PermissionEnum[]> = {
  [FeatureEnum.DASHBOARD]: [PermissionEnum.READ_DASHBOARD, PermissionEnum.DEFAULT],
  [FeatureEnum.PROFILE]: [PermissionEnum.READ_PROFILE, PermissionEnum.EDIT_PROFILE],
  [FeatureEnum.ROLE_MANAGEMENT]: [
    PermissionEnum.CREATE_ROLE,
    PermissionEnum.UPDATE_ROLE,
    PermissionEnum.READ_ROLES,
    PermissionEnum.READ_ROLE_DETAIL,
    PermissionEnum.DELETE_ROLE,
    PermissionEnum.PUBLISH_ROLE_TEMPLATE,
    PermissionEnum.CLONE_ROLE_TEMPLATE,
  ],
  [FeatureEnum.USER_MANAGEMENT]: [
    PermissionEnum.CREATE_USER,
    PermissionEnum.UPDATE_USER,
    PermissionEnum.READ_USERS,
    PermissionEnum.DELETE_USER,
    PermissionEnum.ASSIGN_USER_ROLE,
    PermissionEnum.UPDATE_USER_EMAIL,
    PermissionEnum.TOGGLE_USER_ACTIVE,
  ],
  [FeatureEnum.FINANCIAL_MANAGEMENT]: [
    PermissionEnum.READ_WALLET,
    PermissionEnum.LOAD_WALLET,
    PermissionEnum.READ_TRANSACTIONS,
    PermissionEnum.READ_TRANSACTION_DETAIL,
    PermissionEnum.MANAGE_WITHDRAW_ACCOUNT,
    PermissionEnum.REQUEST_WITHDRAW,
    PermissionEnum.READ_WITHDRAW_REQUESTS,
    PermissionEnum.READ_WITHDRAW_REQUEST_DETAIL,
    PermissionEnum.APPROVE_WITHDRAW,
    PermissionEnum.REJECT_WITHDRAW,
    PermissionEnum.SNOOZE_WITHDRAW,
    PermissionEnum.READ_REFUNDS,
    PermissionEnum.READ_REFUND_DETAIL,
    PermissionEnum.APPROVE_REFUND,
    PermissionEnum.REJECT_REFUND,
  ],
  [FeatureEnum.ORDER_MANAGEMENT]: [
    PermissionEnum.CREATE_ORDER,
    PermissionEnum.CREATE_FIT_ORDER,
    PermissionEnum.READ_FIT_ORDERS,
    PermissionEnum.READ_ORDERS,
    PermissionEnum.READ_ORDER_DETAIL,
    PermissionEnum.TRACK_ORDER,
    PermissionEnum.READ_ORDER_NEXT_CTA,
    PermissionEnum.UPDATE_ORDER,
    PermissionEnum.ACCEPT_ORDER,
    PermissionEnum.REJECT_ORDER,
    PermissionEnum.CANCEL_ORDER,
    PermissionEnum.APPLY_ORDER_COUPON,
    PermissionEnum.UPDATE_ORDER_TIMELINE,
    PermissionEnum.ROLLBACK_ORDER_STATUS,
    PermissionEnum.ASSIGN_PICKUP_AGENT,
    PermissionEnum.MARK_ORDER_DELIVERED,
    PermissionEnum.MANAGE_ORDER_CHARGES,
    PermissionEnum.MANAGE_ORDER_MEDIA,
    PermissionEnum.MAKE_CASH_PAYMENT,
  ],
  [FeatureEnum.CUSTOMER_SUPPORT]: [
    PermissionEnum.READ_SUPPORT_THREADS,
    PermissionEnum.READ_SUPPORT_MESSAGES,
    PermissionEnum.SEND_SUPPORT_MESSAGE,
    PermissionEnum.UPDATE_SUPPORT_THREAD_STATUS,
    PermissionEnum.DELETE_SUPPORT_MESSAGE,
  ],
  [FeatureEnum.AUDIT_LOG]: [PermissionEnum.READ_AUDIT_LOGS, PermissionEnum.READ_AUDIT_LOG_DETAIL],
  [FeatureEnum.VENDOR_MANAGEMENT]: [
    PermissionEnum.CREATE_VENDOR,
    PermissionEnum.UPDATE_VENDOR,
    PermissionEnum.READ_VENDORS,
    PermissionEnum.READ_VENDOR_DETAIL,
    PermissionEnum.DELETE_VENDOR,
    PermissionEnum.UPDATE_VENDOR_DOMAIN,
    PermissionEnum.UPDATE_VENDOR_TAX_CLEARANCE,
    PermissionEnum.TOGGLE_VENDOR_ACTIVE,
    PermissionEnum.TOGGLE_VENDOR_FEATURED,
  ],
  [FeatureEnum.STAFF_MANAGEMENT]: [
    PermissionEnum.CREATE_STAFF,
    PermissionEnum.UPDATE_STAFF,
    PermissionEnum.READ_STAFF,
    PermissionEnum.READ_STAFF_DETAIL,
    PermissionEnum.DELETE_STAFF,
    PermissionEnum.TOGGLE_STAFF_ACTIVE,
  ],
  [FeatureEnum.DESIGNATION_MANAGEMENT]: [
    PermissionEnum.CREATE_DESIGNATION,
    PermissionEnum.UPDATE_DESIGNATION,
    PermissionEnum.READ_DESIGNATIONS,
    PermissionEnum.READ_DESIGNATION_DETAIL,
    PermissionEnum.DELETE_DESIGNATION,
    PermissionEnum.TOGGLE_DESIGNATION_ACTIVE,
  ],
  [FeatureEnum.COURIER_RATE]: [
    PermissionEnum.CREATE_COURIER_RATE,
    PermissionEnum.UPDATE_COURIER_RATE,
    PermissionEnum.READ_COURIER_RATES,
    PermissionEnum.READ_COURIER_RATE_DETAIL,
    PermissionEnum.DELETE_COURIER_RATE,
    PermissionEnum.CLONE_COURIER_RATE,
    PermissionEnum.TOGGLE_COURIER_RATE_ACTIVE,
    PermissionEnum.READ_COURIER_RATE_ALERTS,
    PermissionEnum.CALCULATE_COURIER_RATE,
  ],
  [FeatureEnum.DELIVERY_TYPE]: [
    PermissionEnum.CREATE_DELIVERY_TYPE,
    PermissionEnum.UPDATE_DELIVERY_TYPE,
    PermissionEnum.READ_DELIVERY_TYPES,
    PermissionEnum.READ_DELIVERY_TYPE_DETAIL,
    PermissionEnum.DELETE_DELIVERY_TYPE,
    PermissionEnum.TOGGLE_DELIVERY_TYPE_ACTIVE,
  ],
  [FeatureEnum.CARRIER]: [
    PermissionEnum.CREATE_CARRIER,
    PermissionEnum.UPDATE_CARRIER,
    PermissionEnum.READ_CARRIERS,
    PermissionEnum.READ_CARRIER_DETAIL,
    PermissionEnum.DELETE_CARRIER,
    PermissionEnum.TOGGLE_CARRIER_ACTIVE,
  ],
  [FeatureEnum.COMMODITY]: [
    PermissionEnum.CREATE_COMMODITY,
    PermissionEnum.UPDATE_COMMODITY,
    PermissionEnum.READ_COMMODITIES,
    PermissionEnum.READ_COMMODITY_DETAIL,
    PermissionEnum.DELETE_COMMODITY,
    PermissionEnum.TOGGLE_COMMODITY_ACTIVE,
  ],
  [FeatureEnum.SERVICE_ZONE]: [
    PermissionEnum.CREATE_SERVICE_ZONE,
    PermissionEnum.UPDATE_SERVICE_ZONE,
    PermissionEnum.READ_SERVICE_ZONES,
    PermissionEnum.READ_SERVICE_ZONE_DETAIL,
    PermissionEnum.DELETE_SERVICE_ZONE,
    PermissionEnum.TOGGLE_SERVICE_ZONE_ACTIVE,
    PermissionEnum.UPDATE_SERVICE_ZONE_POSITION,
    PermissionEnum.PREVIEW_SERVICE_ZONE_ACTION,
  ],
  [FeatureEnum.RESTRICTED_GROUP]: [
    PermissionEnum.CREATE_RESTRICTED_GROUP,
    PermissionEnum.UPDATE_RESTRICTED_GROUP,
    PermissionEnum.READ_RESTRICTED_GROUPS,
    PermissionEnum.READ_RESTRICTED_GROUP_DETAIL,
    PermissionEnum.DELETE_RESTRICTED_GROUP,
    PermissionEnum.MANAGE_RESTRICTED_ITEMS,
  ],
  [FeatureEnum.BADGE]: [
    PermissionEnum.CREATE_BADGE,
    PermissionEnum.UPDATE_BADGE,
    PermissionEnum.READ_BADGES,
    PermissionEnum.READ_BADGE_DETAIL,
    PermissionEnum.DELETE_BADGE,
    PermissionEnum.TOGGLE_BADGE_ACTIVE,
    PermissionEnum.ATTACH_BADGE_VENDOR,
  ],
  [FeatureEnum.KYC]: [
    PermissionEnum.SUBMIT_KYC,
    PermissionEnum.UPDATE_KYC,
    PermissionEnum.READ_KYC_REQUESTS,
    PermissionEnum.READ_KYC_DETAIL,
    PermissionEnum.REVIEW_KYC,
  ],
  [FeatureEnum.COUPON]: [
    PermissionEnum.CREATE_COUPON,
    PermissionEnum.UPDATE_COUPON,
    PermissionEnum.READ_COUPONS,
    PermissionEnum.READ_COUPON_DETAIL,
    PermissionEnum.DELETE_COUPON,
    PermissionEnum.TOGGLE_COUPON_ACTIVE,
    PermissionEnum.READ_COUPON_USAGE,
  ],
  [FeatureEnum.SYSTEM_SETTINGS]: [
    PermissionEnum.READ_SYSTEM_SETTINGS,
    PermissionEnum.UPDATE_SYSTEM_SETTINGS,
    PermissionEnum.READ_DYNAMIC_LISTS,
    PermissionEnum.MANAGE_DYNAMIC_LISTS,
  ],
  [FeatureEnum.REFERRAL]: [
    PermissionEnum.MANAGE_REFERRAL,
    PermissionEnum.APPLY_REFERRAL,
    PermissionEnum.READ_REFERRALS,
  ],
  [FeatureEnum.NOTIFICATION]: [
    PermissionEnum.NOTIFY_USER,
    PermissionEnum.READ_NOTIFICATIONS,
    PermissionEnum.UPDATE_NOTIFICATIONS,
    PermissionEnum.DELETE_NOTIFICATIONS,
  ],
  [FeatureEnum.APPS]: [PermissionEnum.READ_APPS],
  [FeatureEnum.CONSIGNEE]: [PermissionEnum.READ_CONSIGNEES, PermissionEnum.MANAGE_CONSIGNEES],
};

export const PERMISSION_FEATURE_MAP: Record<PermissionEnum, FeatureEnum> = Object.entries(
  FEATURE_PERMISSION_MAP
).reduce(
  (acc, [feature, permissions]) => {
    permissions.forEach((permission) => {
      acc[permission] = feature as FeatureEnum;
    });

    return acc;
  },
  {} as Record<PermissionEnum, FeatureEnum>
);

export const getUserPrivileges = (user?: IUser | null): PermissionEnum[] => {
  const privileges = user?.role?.privileges;

  if (!Array.isArray(privileges)) {
    return [];
  }

  return privileges.filter(Boolean) as PermissionEnum[];
};

export const getUserFeatures = (user?: IUser | null): FeatureEnum[] => {
  const features = new Set<FeatureEnum>();

  getUserPrivileges(user).forEach((permission) => {
    const feature = PERMISSION_FEATURE_MAP[permission];
    if (feature) {
      features.add(feature);
    }
  });

  return Array.from(features);
};

export const hasRequiredPermissions = (
  userPermissions: PermissionEnum[],
  requiredPermissions: PermissionEnum[] = [],
  match: AccessMatchMode = AccessMatchMode.ANY
) => {
  if (!requiredPermissions.length) {
    return true;
  }

  return match === AccessMatchMode.ALL
    ? requiredPermissions.every((permission) => userPermissions.includes(permission))
    : requiredPermissions.some((permission) => userPermissions.includes(permission));
};

export const hasRequiredFeatures = (
  userPermissions: PermissionEnum[],
  requiredFeatures: FeatureEnum[] = [],
  match: AccessMatchMode = AccessMatchMode.ANY
) => {
  if (!requiredFeatures.length) {
    return true;
  }

  const userFeatures = new Set(
    userPermissions.map((permission) => PERMISSION_FEATURE_MAP[permission])
  );

  return match === AccessMatchMode.ALL
    ? requiredFeatures.every((feature) => userFeatures.has(feature))
    : requiredFeatures.some((feature) => userFeatures.has(feature));
};

export const hasAccess = (user: IUser | null | undefined, requirement?: AccessRequirementLike) => {
  if (typeof requirement === "string") {
    return Boolean(user?.accessPolicies?.[requirement as AccessPolicyEnum]);
  }

  const anyOf = requirement?.anyOf ?? [];
  const requiredUserTypes = requirement?.userTypes ?? [];
  const requiredPermissions = requirement?.permissions ?? [];
  const requiredFeatures = requirement?.features ?? [];
  const match = requirement?.match ?? AccessMatchMode.ANY;

  if (anyOf.length) {
    return anyOf.some((entry) => hasAccess(user, entry));
  }

  if (!requiredUserTypes.length && !requiredPermissions.length && !requiredFeatures.length) {
    return true;
  }

  if (requiredUserTypes.length && !requiredUserTypes.includes(user?.userType as UserType)) {
    return false;
  }

  const userPermissions = getUserPrivileges(user);

  return (
    hasRequiredPermissions(userPermissions, requiredPermissions, match) &&
    hasRequiredFeatures(userPermissions, requiredFeatures, match)
  );
};
