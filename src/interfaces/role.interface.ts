import { UserType } from "./enum.interface";

export enum PrivilegeEnum {
  READ_DASHBOARD = "read_dashboard",
  READ_PROFILE = "read_profile",
  EDIT_PROFILE = "edit_profile",
  CREATE_ROLE = "create_role",
  UPDATE_ROLE = "update_role",
  READ_ROLES = "read_roles",
  READ_ROLE_DETAIL = "read_role_detail",
  DELETE_ROLE = "delete_role",
  PUBLISH_ROLE_TEMPLATE = "publish_role_template",
  CLONE_ROLE_TEMPLATE = "clone_role_template",
  CREATE_USER = "create_user",
  UPDATE_USER = "update_user",
  READ_USERS = "read_users",
  DELETE_USER = "delete_user",
  ASSIGN_USER_ROLE = "assign_user_role",
  UPDATE_USER_EMAIL = "update_user_email",
  TOGGLE_USER_ACTIVE = "toggle_user_active",
  MANAGE_REFERRAL = "manage_referral",
  NOTIFY_USER = "notify_user",
  DEFAULT = "default",
}

export type PermissionFeatureKey = "dashboard" | "profile" | "role_management" | "user_management";

export interface IPermissionDefinition {
  name: string;
  slug: PrivilegeEnum;
  feature: PermissionFeatureKey;
  description: string;
  userType: UserType[];
  implies?: PrivilegeEnum[];
}

export interface IRole {
  _id: string;
  name: string;
  description?: string;
  privileges: PrivilegeEnum[];
  userType: Exclude<UserType, UserType.USER | UserType.NONE>;
  isMutable?: boolean;
  isSeed?: boolean;
  isTemplate?: boolean;
  isAssignableToNewVendors?: boolean;
  isActive?: boolean;
  slug?: string;
  vendor?: string;
  templateRole?: string;
  userCount?: number;
}

export interface IRoleFormValues {
  _id?: string;
  name: string;
  description: string;
  privileges: PrivilegeEnum[];
  userType: Exclude<UserType, UserType.USER | UserType.NONE>;
  vendor?: string;
  isTemplate?: boolean;
  templateRole?: string;
  isAssignableToNewVendors?: boolean;
  applyToAllVendors?: boolean;
}
