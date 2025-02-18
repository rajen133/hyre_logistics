import { GradeGroupFormFieldInterface, StudentInterface } from "interfaces";

export interface AssignStudentDetailsFormInterface
  extends GradeGroupFormFieldInterface {
  prefix?: string;
  to?: GradeGroupFormFieldInterface;
  type?: "assign_roll_number" | "upgrade_grade" | "upgrade_house";
  autoGenerateRollNo?: boolean;
  students?: StudentInterface[];
}

export interface AssignOptionalSubjectRowFormInterface
  extends StudentInterface {
  subjects: string[];
}
export interface AssignOptionalSubjectFormInterface
  extends GradeGroupFormFieldInterface {
  students: Partial<AssignOptionalSubjectRowFormInterface>[];
}
export interface AssignOptionalSubjectInterface
  extends GradeGroupFormFieldInterface {
  student_id: string;
  subjects: string[];
}

export enum StudentAttributeEnum {
  BLOOD_GROUP = "show_blood_group",
  DOB = "show_dob",
  NAME = "show_name",
  GENDER = "show_gender",
  CONTACT = "show_contact",
  NATIONALITY = "show_nationality",
  TEMPORARY_ADDRESS = "show_temporary_location",
  PERMANENT_ADDRESS = "show_permanent_address",
  EMERGENCY_CONTACT_NO = "show_emergency_contact_no",
  GRADE = "show_grade",
  ROLL_NO = "show_roll_no",
  HOUSE = "show_house",
}
export interface StudentAttributeStatusInterface {
  [StudentAttributeEnum.BLOOD_GROUP]: boolean;
  [StudentAttributeEnum.DOB]: boolean;
  [StudentAttributeEnum.NATIONALITY]: boolean;
  [StudentAttributeEnum.NAME]: boolean;
  [StudentAttributeEnum.GENDER]: boolean;
  [StudentAttributeEnum.TEMPORARY_ADDRESS]: boolean;
  [StudentAttributeEnum.PERMANENT_ADDRESS]: boolean;
  [StudentAttributeEnum.EMERGENCY_CONTACT_NO]: boolean;
  [StudentAttributeEnum.GRADE]: boolean;
  [StudentAttributeEnum.ROLL_NO]: boolean;
  [StudentAttributeEnum.HOUSE]: boolean;
  [StudentAttributeEnum.CONTACT]: boolean;
}
