import { GradeGroupFormFieldInterface } from "interfaces";

export enum AssignmentStatusEnum {
  PENDING = "pending",
  DONE = "approved",
  REDO = "re-assigned",
  REJECTED = "rejected",
  SUBMITTED = "submitted",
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
  roll_no?: string;
  checked?: {
    approved_on?: string;
    name?: string;
    status?: AssignmentStatusEnum;
    type?: string;
  };
  submitted_to: string;
  first_name: string;
  middle_name: string;
  last_name: string;
  allow_submission_after_deadline?: number;
}
export interface AssignmentInterface extends GradeGroupFormFieldInterface {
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
  allow_publish_to_forum: number;
  query_id?: string;
  added_by?: string;
  send_notification: boolean;
  submission_count: {
    [AssignmentStatusEnum.PENDING]: number;
    [AssignmentStatusEnum.REDO]: number;
    [AssignmentStatusEnum.REJECTED]: number;
    [AssignmentStatusEnum.DONE]: number;
    assigned: number;
  };
  //   for students
  status: AssignmentStatusEnum;
  total_points: number;
  assignment_id: string;
}
