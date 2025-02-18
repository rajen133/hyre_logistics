import { DocumentInterface } from "./general.interface";
import { GradeGroupFormFieldInterface } from "./utils.interface";
import { FiscalMonthEnum, MaritalStatusEnum } from "../system";

export interface StaffQualificationsInterface {
  qualification: string;
  university_or_board: string;
  passed_year: string;
  stream: string;
  division: string;
}
export interface StaffTrainingInterface {
  training_type: string;
  training_year: string;
  subject_id: string;
  duration: string;
  organizer: string;
  from: string;
  to: string;
  level: string;
  rank: string;
}

export interface StaffProfessionalExperienceInterface {
  organization: string;
  level_id: string;
  rank_id: string;
  position_id: string;
  staff_type_id: string;
  from: string;
  to: string;
}
interface StaffProfessionalInterface {
  appointed_date: string;
  year_id: string;
  appointed_on: string;
  promoted_on: string;
  promotion_type: string;
  level_id: string;
  rank_id: string;
  position_id: string;
  type: string;
  previous_grade: string;
  current_grade: string;
  appointed_subject: string;
  major_subject: string;
}
export interface StaffInterface extends StaffProfessionalInterface {
  id: string;
  hired_year: string;
  hired_by: string;

  first_name: string;
  last_name: string;
  middle_name: string;
  name_in_nepali: string;
  gender: number;
  dob_bs: string;
  dob_ad: string;
  caste_id: string;
  disability_id: string;
  mother_tongue: string;
  nationality: string;
  citizenship_no: string;
  marital_status: MaritalStatusEnum;
  contact_no: string;
  email: string;
  staff_type_id: string;
  image: string;
  blood_group: string;

  //address
  permanent_address: string;
  temporary_address: string;
  // family
  father_name: string;
  mother_name: string;
  spouse_name: string;
  will_person: string;
  // bank details
  bank_id: string;
  account_no: string;
  branch: string;
  professional_details: StaffProfessionalInterface;
  // Other documents
  license_no: string;
  license_issued_date: string;
  insurance_no: string;
  pf_no: string;
  trk_no: string;
  pan_no: string;
  cit_no: string;

  // academic details
  qualifications: StaffQualificationsInterface[];
  academic_details: StaffQualificationsInterface[];
  // trainings
  trainings: StaffTrainingInterface[];
  training_details: StaffTrainingInterface[];
  // professional_experiences
  professional_experiences: Partial<StaffProfessionalExperienceInterface>[];
  // professional Details

  // emergency details
  emergency_contact_person_name: string;
  emergency_contact_person_relation: string;
  emergency_contact_person_contact_no: string;
  // document
  documents: DocumentInterface[];
  //  health
  status: string;
  disease: string[];
  medications: string[];
  notes: string;

  //  access_control
  user_level_id: string;
  //   for staff form
  same_as_permanent_address?: boolean;
}
export enum AccessControlAddEnum {
  ADD = 1,
  REMOVE = 0,
}

export interface TeachingDetailsInterface
  extends Partial<GradeGroupFormFieldInterface> {
  staff_id?: string;
  subject_id: string;
  class_teacher?: number;
  is_added: AccessControlAddEnum;
}

export interface StaffInsuranceInterface {
  id: string;

  staff_id: string;
  insurance_company_name: string;
  policy_no: string;
  start_date: string;
  till_date: string;
  premium_amount: number;
}
export interface StaffLoanInterface {
  id: string;

  staff_id: string;
  bank_id: string;
  purpose_of_loan: string;
  loan_amount: number;
  emi_amount: number;
  payback_time: number;
  issued_on: string;
  expired_on: string;
}
export interface StaffSalaryInterface {
  id: string;
  year_id: string;
  month: FiscalMonthEnum;
  staff_id: string;
  salary_topic_id: string;
  amount: number;
}
