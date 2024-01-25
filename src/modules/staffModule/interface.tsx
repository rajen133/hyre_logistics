export interface TeachingDetailsRowFormInterface {
  grade_id: string;
  section_id: string[];
  subject_id: string[];
}
export interface TeachingDetailsFormInterface {
  staff_id: string;
  year_id: string;
  data: TeachingDetailsRowFormInterface[];
}

export interface AssignStaffRoleFormInterface {
  user_level_id: string;
  staff_id: string;
  tenant_id: string;
  position_id: string;
}
