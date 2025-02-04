import {
  BusinessPermissionEnum,
  GenderTypeEnum,
  PermissionEnum,
  PreferenceInterface,
} from "interfaces";

export interface TenantInterface {
  id: string;
  number: string;
  name: string;
  logo: string;
  email: string;
  contact_number: string;
  address?: string;
  province_id: string;
  district_id: string;
  local_level_id: string;

  additional_purchase?: {
    sms: number;
  };
  tole: string;
  ward_number: string;
  see_code: string;
  hseb_code: string;
  registration_no: string;
  latitude: string;
  longitude: string;
  status: number;
  additional_details: {
    headteacher_name: string;
    signature: string;
    contact_no: string;
    contact_person_name: string;
    contact_person_contact_no: string;
  };
  preference: PreferenceInterface;
  domain_name: string;
}
export interface UserTeachingDetailsInterface {
  id: string;
  sections: {
    id: string;
    subjects: string[];
  }[];
}
export enum RoleTypeEnum {
  ADMIN = "admin",
  TEACHER = "teacher",
  SUPER_ADMIN = "super-admin",
  OTHER_STAFF = "other_staff",
  STAFF = "staff",
  STUDENT = "student",
  LOCAL_LEVEL = "local-level",
}
export interface StudentEntityInterface {
  first_name?: string;
  last_name?: string;
  middle_name?: string;
  name_in_nepali?: string;
  nationality?: string;
  admitted_year?: number;
  blood_group?: string;
  contact_no?: string;
  current_grade?: string;
  current_house?: string;
  current_level?: string;
  current_section?: string;
  current_stream?: string;
  dob_ad?: string;
  dob_bs?: string;
  email?: string;
  caste_id?: string;
  mother_tongue?: string;
  national_id?: string;
  birth_certificate_no?: string;
  schooling_source?: string;
  notes?: string;
  status?: string;
  disease?: string[];
  medications?: string[];
  emergency_contact_person_contact_no?: string;
  emergency_contact_person_name?: string;
  emergency_contact_person_relation?: string;
  father_name?: string;
  disability_id?: string;
  gender?: GenderTypeEnum;
  mother_name?: string;
  permanent_address?: string;
  temporary_address?: string;
  current_grade_details?: {
    agency_registration_no: string;
    gpa: string;
    grade_id: string;
    house_id: string;
    id: string;
    image: string;
    level_id: string;
    registration_no: string;
    roll_no: string;
    schooling_source: string;
    section_id: string;
    stream: string;
    stream_id: string;
    student_id: string;
    symbol_no: string;
    total_attendance: number;
    year_id: string;
  };
}
export interface UserInterface {
  email: string;
  id: string;
  image: string;
  is_admin: number;
  name: string;
  permissions: PermissionEnum[];
  business_permission: BusinessPermissionEnum[];
  role: {
    id: string;
    role: string;
    slug: RoleTypeEnum;
  };
  local_level_managed?: boolean;
  type: RoleTypeEnum;
  change_password?: "force" | "recommended";
  role_id: string;
  status: number;
  tenant: Partial<TenantInterface>;
  tenant_id: string;
  preference?: PreferenceInterface;
  entity?: StudentEntityInterface;
  entity_id?: string;
  teaching_details: UserTeachingDetailsInterface[];
}
