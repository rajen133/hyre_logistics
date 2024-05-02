import { StudentFormAttributeParentNameEnum } from "./student.interface";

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
  [name: string]:
    | PermissionInterface[]
    | {
        [name: string]: PermissionInterface[];
      };
}

export interface CustomAttributeListInterface {
  [StudentFormAttributeParentNameEnum.GENERAL_INFORMATION]: {
    label: string;
    value: string;
  }[];
  [StudentFormAttributeParentNameEnum.FAMILY_INFORMATION]: {
    label: string;
    value: string;
  }[];
  [StudentFormAttributeParentNameEnum.HEALTH_AND_EMERGENCY_INFORMATION]: {
    label: string;
    value: string;
  }[];
  [StudentFormAttributeParentNameEnum.DOCUMENT]: {
    label: string;
    value: string;
  }[];
}

export interface StudentAttributeInterface {
  id: string;
  fields: {
    editable: {
      [StudentFormAttributeParentNameEnum.GENERAL_INFORMATION]: string[];
      [StudentFormAttributeParentNameEnum.DOCUMENT]: string[];
      [StudentFormAttributeParentNameEnum.FAMILY_INFORMATION]: string[];
      [StudentFormAttributeParentNameEnum.HEALTH_AND_EMERGENCY_INFORMATION]: string[];
    };
  };
}
