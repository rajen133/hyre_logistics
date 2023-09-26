import { DocumentInterface } from "./general.interface";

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
  symbol_no: string;
  roll_no: string;
  schooling_source: string;
  image: string;
  total_attendance: number;
  gpa: number;
  percentage: number;
}
export interface StudentInterface {
  id: string;
  // general details
  first_name: string;
  middle_name: string;
  last_name: string;
  name_in_nepali: string;
  gender: string;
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
  year_id: string;
  grade_id: string;
  section_id: string;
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
}
