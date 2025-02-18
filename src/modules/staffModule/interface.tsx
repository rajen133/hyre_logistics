import { GradeGroupFormFieldInterface } from "interfaces";

export interface TeachingDetailsRowFormInterface {
  staff_id: string;
  subject_id: string[];
  class_teacher?: number;
}
export interface TeachingDetailsFormInterface
  extends GradeGroupFormFieldInterface {
  data: TeachingDetailsRowFormInterface[];
  class_teacher?: string;
}

export interface StaffTeachingFormDetailsRowInterface
  extends GradeGroupFormFieldInterface {
  subject_id: string[];
}
export interface StaffTeachingFormInterface {
  data: Partial<StaffTeachingFormDetailsRowInterface>[];
}
export interface AssignLevelFormInterface {
  user_level_id: string;
  staff_id: string;
  tenant_id: string;
  position_id?: string;
}

export enum StaffAttributeEnum {
  BLOOD_GROUP = "show_blood_group",
  CITIZENSHIP_NO = "show_citizenship_no",
  CONTACT_NO = "show_contact",
  DOB = "show_dob",
  NAME = "show_name",
  GENDER = "show_gender",
  USER_LEVEL = "show_user_level",
  EMAIL = "show_email",
  NATIONALITY = "show_nationality",
  POSITION = "show_position",
  TEMPORARY_ADDRESS = "show_temporary_location",
  PERMANENT_ADDRESS = "show_permanent_address",
  HIRED_BY = "show_hired_by",
  STAFF_TYPE = "show_staff_type",
  EMERGENCY_CONTACT_NO = "show_emergency_contact_no",
}
export interface StaffAttributeInterface {
  [StaffAttributeEnum.BLOOD_GROUP]: boolean;
  [StaffAttributeEnum.CITIZENSHIP_NO]: boolean;
  [StaffAttributeEnum.CONTACT_NO]: boolean;
  [StaffAttributeEnum.DOB]: boolean;
  [StaffAttributeEnum.NATIONALITY]: boolean;
  [StaffAttributeEnum.NAME]: boolean;
  [StaffAttributeEnum.GENDER]: boolean;
  [StaffAttributeEnum.USER_LEVEL]: boolean;
  [StaffAttributeEnum.POSITION]: boolean;
  [StaffAttributeEnum.TEMPORARY_ADDRESS]: boolean;
  [StaffAttributeEnum.PERMANENT_ADDRESS]: boolean;
  [StaffAttributeEnum.HIRED_BY]: boolean;
  [StaffAttributeEnum.STAFF_TYPE]: boolean;
  [StaffAttributeEnum.EMERGENCY_CONTACT_NO]: boolean;
  [StaffAttributeEnum.EMAIL]: boolean;
}
