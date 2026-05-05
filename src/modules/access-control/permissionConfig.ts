import { IPermissionDefinition, PermissionFeatureKey, PrivilegeSlug, UserType } from "interfaces";

const getPermissionBySlug = (permissionDefinitions: IPermissionDefinition[]) =>
  new Map(permissionDefinitions.map((permission) => [permission.slug, permission]));

export const getGroupedPermissionsForService = (
  permissionDefinitions: IPermissionDefinition[],
  userType: UserType
) =>
  permissionDefinitions
    .filter((permission) => permission.userType.includes(userType))
    .reduce(
      (acc, permission) => {
        if (!acc[permission.feature]) acc[permission.feature] = [];
        acc[permission.feature].push(permission);
        return acc;
      },
      {} as Record<PermissionFeatureKey, IPermissionDefinition[]>
    );

export const resolvePrivilegeDependencies = (
  permissionDefinitions: IPermissionDefinition[],
  privileges: PrivilegeSlug[] = [],
  userType?: UserType
): PrivilegeSlug[] => {
  const permissionBySlug = getPermissionBySlug(permissionDefinitions);
  const resolved = new Set<PrivilegeSlug>();
  const queue = [...privileges];

  while (queue.length) {
    const current = queue.shift();
    if (!current || resolved.has(current)) continue;

    const definition = permissionBySlug.get(current);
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
  permissionDefinitions: IPermissionDefinition[],
  selected: PrivilegeSlug[],
  privilege: PrivilegeSlug,
  userType: UserType
) => {
  const nextSelected = selected.filter((entry) => entry !== privilege);
  const resolved = resolvePrivilegeDependencies(permissionDefinitions, nextSelected, userType);
  return nextSelected.filter((entry) => resolved.includes(entry));
};

export const togglePrivilegeSelection = (
  permissionDefinitions: IPermissionDefinition[],
  selected: PrivilegeSlug[],
  privilege: PrivilegeSlug,
  checked: boolean,
  userType: UserType
) => {
  if (checked) {
    return resolvePrivilegeDependencies(permissionDefinitions, [...selected, privilege], userType);
  }
  return removePrivilegeWithDependencies(permissionDefinitions, selected, privilege, userType);
};
