import { GradeGroupFieldInterface } from "interfaces";

export interface AssignmentInterface extends GradeGroupFieldInterface {
  title: string;
  description: string;
  file: string[];
  subject_id: string;
  due_date: string;
  submit_after_deadline: number;
  is_compulsory: number;
  point: number;
  id: string;
  link: string;
}
