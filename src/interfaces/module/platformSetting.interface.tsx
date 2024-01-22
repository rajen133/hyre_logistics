export interface UserLevelInterface {
  id: string;
  level: string;
  priority: number;
  level_ids: string[];
  slug?: string;
  business_permissions?: string[];
}

export interface PermissionInterface {
  group: string;
  permission: string;
  priority: number;
  slug: string;
}

export interface BusinessPermissionInterface {
  [name: string]: PermissionInterface[];
}
