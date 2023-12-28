type marksType = {
  th: number;
  pr: number;
};
export interface SubjectDetailsPayloadInterface {
  subject_id: string;
  code: string;
  credit_hour: Partial<marksType>;
  pass_marks: Partial<marksType>;
  full_marks: Partial<marksType>;
}
export interface AssignSubjectPayloadInterface {
  grade_id: string;
  year_id: string;
  copy_previous_field?: number;
  subjects: SubjectDetailsPayloadInterface[];
}
