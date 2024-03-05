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

export enum StudentAttributeParentNameEnum {
  BASIC_INFORMATION = "basic_information",
  CONTACT_INFORMATION = "contact_information",
  EMERGENCY_CONTACT = "emergency_contact",
  FAMILIES = "families",
}

export interface CustomAttributeListInterface {
  [StudentAttributeParentNameEnum.BASIC_INFORMATION]: {
    label: string;
    value: string;
  }[];
  [StudentAttributeParentNameEnum.CONTACT_INFORMATION]: {
    label: string;
    value: string;
  }[];
  [StudentAttributeParentNameEnum.EMERGENCY_CONTACT]: {
    label: string;
    value: string;
  }[];
  [StudentAttributeParentNameEnum.FAMILIES]: { label: string; value: string }[];
}

export interface StudentAttributeInterface {
  id: string;
  fields: {
    editable: {
      [StudentAttributeParentNameEnum.BASIC_INFORMATION]: string[];
      [StudentAttributeParentNameEnum.CONTACT_INFORMATION]: string[];
      [StudentAttributeParentNameEnum.EMERGENCY_CONTACT]: string[];
      [StudentAttributeParentNameEnum.FAMILIES]: string[];
    };
  };
}
