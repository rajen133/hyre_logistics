import { IPermissionDefinition, PermissionFeatureKey, PrivilegeEnum, UserType } from "interfaces";

const createPermission = (
  name: string,
  slug: PrivilegeEnum,
  feature: PermissionFeatureKey,
  userType: UserType[],
  description: string,
  implies: PrivilegeEnum[] = []
): IPermissionDefinition => ({
  name,
  slug,
  feature,
  userType,
  description,
  implies,
});

const sharedUserTypes = [
  UserType.HYRE,
  UserType.INTERNATIONAL_CARGO_VENDOR,
  UserType.DOMESTIC_LOGISTIC_VENDOR,
];
const allAppUserTypes = [...sharedUserTypes, UserType.USER];
const hyreOnly = [UserType.HYRE];

export const permissionDefinitions: IPermissionDefinition[] = [
  createPermission(
    "View Dashboard",
    PrivilegeEnum.READ_DASHBOARD,
    "dashboard",
    sharedUserTypes,
    "Access the dashboard for the selected service."
  ),
  createPermission(
    "Read Profile",
    PrivilegeEnum.READ_PROFILE,
    "profile",
    sharedUserTypes,
    "View profile details for the selected service."
  ),
  createPermission(
    "Edit Profile",
    PrivilegeEnum.EDIT_PROFILE,
    "profile",
    sharedUserTypes,
    "Update profile details for the selected service.",
    [PrivilegeEnum.READ_PROFILE]
  ),
  createPermission(
    "Create Roles",
    PrivilegeEnum.CREATE_ROLE,
    "role_management",
    sharedUserTypes,
    "Create roles for the selected service.",
    [PrivilegeEnum.READ_ROLES]
  ),
  createPermission(
    "Update Roles",
    PrivilegeEnum.UPDATE_ROLE,
    "role_management",
    sharedUserTypes,
    "Update existing roles for the selected service.",
    [PrivilegeEnum.READ_ROLES, PrivilegeEnum.READ_ROLE_DETAIL]
  ),
  createPermission(
    "Read Roles",
    PrivilegeEnum.READ_ROLES,
    "role_management",
    sharedUserTypes,
    "List roles for the selected service."
  ),
  createPermission(
    "Read Role Detail",
    PrivilegeEnum.READ_ROLE_DETAIL,
    "role_management",
    sharedUserTypes,
    "View a single role and its resolved permissions.",
    [PrivilegeEnum.READ_ROLES]
  ),
  createPermission(
    "Delete Roles",
    PrivilegeEnum.DELETE_ROLE,
    "role_management",
    sharedUserTypes,
    "Delete or archive roles for the selected service.",
    [PrivilegeEnum.READ_ROLES, PrivilegeEnum.READ_ROLE_DETAIL]
  ),
  createPermission(
    "Publish Vendor Role Templates",
    PrivilegeEnum.PUBLISH_ROLE_TEMPLATE,
    "role_management",
    hyreOnly,
    "Publish a vendor role template to vendor workspaces.",
    [PrivilegeEnum.READ_ROLES, PrivilegeEnum.UPDATE_ROLE]
  ),
  createPermission(
    "Clone Vendor Role Templates",
    PrivilegeEnum.CLONE_ROLE_TEMPLATE,
    "role_management",
    sharedUserTypes,
    "Clone a template role into a vendor workspace.",
    [PrivilegeEnum.READ_ROLES, PrivilegeEnum.READ_ROLE_DETAIL]
  ),
  createPermission(
    "Create Users",
    PrivilegeEnum.CREATE_USER,
    "user_management",
    sharedUserTypes,
    "Create users for the selected service.",
    [PrivilegeEnum.READ_USERS]
  ),
  createPermission(
    "Update Users",
    PrivilegeEnum.UPDATE_USER,
    "user_management",
    sharedUserTypes,
    "Update user profile details for the selected service.",
    [PrivilegeEnum.READ_USERS]
  ),
  createPermission(
    "Read Users",
    PrivilegeEnum.READ_USERS,
    "user_management",
    sharedUserTypes,
    "List users for the selected service."
  ),
  createPermission(
    "Delete Users",
    PrivilegeEnum.DELETE_USER,
    "user_management",
    sharedUserTypes,
    "Delete users or remove workspaces for the selected service.",
    [PrivilegeEnum.READ_USERS]
  ),
  createPermission(
    "Assign User Roles",
    PrivilegeEnum.ASSIGN_USER_ROLE,
    "user_management",
    sharedUserTypes,
    "Assign or change roles within a workspace.",
    [PrivilegeEnum.READ_USERS, PrivilegeEnum.READ_ROLES]
  ),
  createPermission(
    "Update User Email",
    PrivilegeEnum.UPDATE_USER_EMAIL,
    "user_management",
    sharedUserTypes,
    "Change a managed user's email address.",
    [PrivilegeEnum.READ_USERS, PrivilegeEnum.UPDATE_USER]
  ),
  createPermission(
    "Toggle User Active State",
    PrivilegeEnum.TOGGLE_USER_ACTIVE,
    "user_management",
    sharedUserTypes,
    "Activate or deactivate a managed user or workspace.",
    [PrivilegeEnum.READ_USERS, PrivilegeEnum.UPDATE_USER]
  ),
  createPermission(
    "Manage Referral",
    PrivilegeEnum.MANAGE_REFERRAL,
    "user_management",
    hyreOnly,
    "Manage referral programs."
  ),
  createPermission(
    "Notify User",
    PrivilegeEnum.NOTIFY_USER,
    "user_management",
    hyreOnly,
    "Send platform notifications to users.",
    [PrivilegeEnum.READ_USERS]
  ),
  createPermission(
    "Default",
    PrivilegeEnum.DEFAULT,
    "dashboard",
    allAppUserTypes,
    "Fallback vendor access."
  ),
];

const permissionBySlug = new Map(
  permissionDefinitions.map((permission) => [permission.slug, permission])
);

export const getPermissionDefinition = (slug: PrivilegeEnum) => permissionBySlug.get(slug);

export const getPermissionsForService = (userType: UserType) =>
  permissionDefinitions.filter((permission) => permission.userType.includes(userType));

export const getGroupedPermissionsForService = (userType: UserType) =>
  getPermissionsForService(userType).reduce(
    (acc, permission) => {
      acc[permission.feature].push(permission);
      return acc;
    },
    {
      dashboard: [],
      profile: [],
      role_management: [],
      user_management: [],
    } as Record<PermissionFeatureKey, IPermissionDefinition[]>
  );

export const resolvePrivilegeDependencies = (
  privileges: PrivilegeEnum[] = [],
  userType?: UserType
): PrivilegeEnum[] => {
  const resolved = new Set<PrivilegeEnum>();
  const queue = [...privileges];

  while (queue.length) {
    const current = queue.shift();
    if (!current || resolved.has(current)) continue;

    const definition = getPermissionDefinition(current);
    if (!definition) continue;
    if (userType && !definition.userType.includes(userType)) continue;

    resolved.add(current);
    for (const implied of definition.implies ?? []) {
      if (!resolved.has(implied)) {
        queue.push(implied);
      }
    }
  }

  return [...resolved];
};

export const removePrivilegeWithDependencies = (
  selected: PrivilegeEnum[],
  privilege: PrivilegeEnum,
  userType: UserType
) => {
  const nextSelected = selected.filter((entry) => entry !== privilege);
  const resolved = resolvePrivilegeDependencies(nextSelected, userType);
  return nextSelected.filter((entry) => resolved.includes(entry));
};

export const togglePrivilegeSelection = (
  selected: PrivilegeEnum[],
  privilege: PrivilegeEnum,
  checked: boolean,
  userType: UserType
) => {
  if (checked) {
    return resolvePrivilegeDependencies([...selected, privilege], userType);
  }
  return removePrivilegeWithDependencies(selected, privilege, userType);
};
