import { GradeGroupFieldInterface, GradeSubjectInterface } from "interfaces";

export interface AssignSubjectPayloadInterface
  extends Partial<GradeGroupFieldInterface> {
  copy_previous_field?: number;
  subjects: GradeSubjectInterface[];
}
