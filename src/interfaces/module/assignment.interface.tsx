import { GradeGroupFieldInterface } from "interfaces";

export enum AssignmentStatusEnum {
  PENDING = 0,
  DONE = 1,
  REDO = 2,
  REJECTED = 3,
}
export interface StudentAssignmentInterface {
  id: string;
  assignment_id: string;
  student_id: string;
  remarks: string;
  description: string;
  file: string[];
  submitted_date: string;
  status: AssignmentStatusEnum;
  point: string;
  checked_by: string;
  submitted_to: string;
  first_name: string;
  middle_name: string;
  last_name: string;
}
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
  student_assignment?: StudentAssignmentInterface[];
}
