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
