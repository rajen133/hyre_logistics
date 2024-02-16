import { GradeSubjectInterface } from "interfaces";

export interface AssignSubjectPayloadInterface {
  grade_id: string;
  year_id: string;
  copy_previous_field?: number;
  subjects: GradeSubjectInterface[];
}
