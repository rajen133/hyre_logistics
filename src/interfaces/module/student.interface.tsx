import { GradeGroupFormFieldInterface } from "./utils.interface";
import { GenderTypeEnum } from "../system";

export interface StudentDocumentInterface {
  document_type_id: string;
  document: string[];
}
export interface StudentFamilyInterface {
  name: string;
  contact_no: string;
  email: string;
  occupation: {
    position: string;
    office_name: string;
    office_contact_no: string;
    address: string;
  };
  relationship: string;
}
export interface AcademicHistoryInterface {
  id: string;
  student_id: string;
  year_id: string;
  grade_id: string;
  section_id: string;
  registration_no: string;
  house_id: string;
  stream: string;
  stream_id?: string;
  level_id?: string;

  symbol_no: string;
  roll_no: string;
  schooling_source: string;
  image: string;
  total_attendance: number;
  gpa: number;
  percentage: number;
}
export interface StudentInterface extends GradeGroupFormFieldInterface {
  id: string;
  // general details
  first_name: string;
  middle_name: string;
  last_name: string;
  name_in_nepali: string;
  gender: GenderTypeEnum;
  blood_group: string;
  father_name: string;
  mother_name: string;
  nationality: string;
  dob_bs: string;
  dob_ad: string;
  caste_id: string;
  disability_id: string;
  mother_tongue: string;
  ecd: string;
  ecd_type: string;
  ecd_number: string;
  vital_reg_no: string;
  national_id: string;
  birth_certificate_no: string;
  permanent_address: string;
  temporary_address: string;
  email: string;
  contact_no: string;
  academic_histories: AcademicHistoryInterface[];
  // academic details
  house_id: string;
  stream: string;
  symbol_no: string;
  schooling_source: string;
  image: string;
  roll_no: string;
  admitted_year: string;
  // emergency details
  emergency_contact_person_name: string;
  emergency_contact_person_relation: string;
  emergency_contact_person_contact_no: string;
  // document
  documents: StudentDocumentInterface[];
  //families
  families: StudentFamilyInterface[];
  //  health
  status: string;
  disease: string[];
  medications: string[];
  notes: string;

  registration_no?: string;

  name?: string;
  username?: string;

  //   just to handle student form
  indexForEmergencyContact?: number;
  same_as_permanent_address?: boolean;
}

export enum StudentFormAttributeParentNameEnum {
  GENERAL_INFORMATION = "general_information",
  FAMILY_INFORMATION = "family_information",
  HEALTH_AND_EMERGENCY_INFORMATION = "health_and_emergency_information",
  DOCUMENT = "document",
}
export enum FamilyInformationValuesEnum {
  NAME = "name",
  RELATIONSHIP = "relationship",
  OFFICE_CONTACT_NO = "office_contact_no",
  ADDRESS = "address",
  POSITION = "position",
  CONTACT_NO = "contact_no",
  OFFICE_NAME = "office_name",
  EMAIL = "email",
}
export enum GeneralInformationValuesEnum {
  FIRST_NAME = "first_name",
  NAME_IN_NEPALI = "name_in_nepali",
  TEMPORARY_ADDRESS = "temporary_address",
  DOB_AD = "dob_ad",
  BLOOD_GROUP = "blood_group",
  DISABILITY_ID = "disability_id",
  BIRTH_CERTIFICATE_NO = "birth_certificate_no",
  STREAM_ID = "stream_id",
  SYMBOL_NO = "symbol_no",
  ADMITTED_YEAR = "admitted_year",
  YEAR_ID = "year_id",
  SCHOOLING_SOURCE = "schooling_source",
  SECTION_ID = "section_id",
  GRADE_ID = "grade_id",
  MOTHER_TONGUE = "mother_tongue",
  IMAGE = "image",
  EMAIL = "email",
  GENDER = "gender",
  NATIONALITY = "nationality",
  MIDDLE_NAME = "middle_name",
  LAST_NAME = "last_name",
  DOB_BS = "dob_bs",
  PERMANENT_ADDRESS = "permanent_address",
  CONTACT_NO = "contact_no",
  CASTE_ID = "caste_id",
  NATIONAL_ID = "national_id",
  LEVEL_ID = "level_id",
  HOUSE_ID = "house_id",
  ROLL_NO = "roll_no",
}
export enum DocumentValuesEnum {
  DOCUMENT_TYPE_ID = "document_type_id",
  DOCUMENT = "document",
}
export enum HealthValuesEnum {
  EMERGENCY_CONTACT_PERSON_NAME = "emergency_contact_person_name",
  STATUS = "status",
  NOTES = "notes",
  DISEASE = "disease",
  EMERGENCY_CONTACT_PERSON_RELATION = "emergency_contact_person_relation",
  MEDICATIONS = "medications",
  EMERGENCY_CONTACT_PERSON_CONTACT_NO = "emergency_contact_person_contact_no",
}
