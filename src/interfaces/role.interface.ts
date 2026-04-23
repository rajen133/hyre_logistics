import { UserType } from "./enum.interface";

export type PrivilegeSlug = string;
export type PermissionFeatureKey = string;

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
