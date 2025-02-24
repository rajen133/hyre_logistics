import { StudentInterface } from "./student.interface";

export enum AttendanceStatusEnum {
  ABSENT = 0,
  PRESENT = 1, // on time
  LATE = 2,
}

export interface AttendanceInterface {
  id: string;
  year_id: string;
  student_id: string;
  grade_id: string;
  section_id: string;
  subject_id: string;
  remarks: string;
  status: AttendanceStatusEnum;
  date: Date;
}
export interface AttendanceLedgerInterface extends StudentInterface {
  attendances: AttendanceInterface[];
}

export enum LeaveRequestStatusEnum {
  PENDING = "pending",
  APPROVED = "approved",
  DECLINED = "declined",
}
export interface StudentLeaveRequestInterface {
  id: string;
  tenant_id: string;
  student_id: string;
  date: string;
  remarks: string;
  file: string;
  response: string;
  status: LeaveRequestStatusEnum;
  approved_by: string;
  requested_to: string;
  approved: {
    name: string;
    type: string;
    approved_on: string;
    declined_on: string;
  };
  requested: string;
  requested_by: {
    name: string;
    gender: string;
    grade_id: string;
    level_id: string;
    stream_id: string;
    section_id: string;
    requested_at: string;
  };
}
export interface StaffLeaveRequestInterface {
  id: string;

  batch: string;
  response: string;
  request_date: string;
  date?: string;
  file?: string;
  status: LeaveRequestStatusEnum;
  no_of_leave: number;
  year_id: string;
  staff_id: string;
  leave_type_id: string;
  from: string;
  to: string;
  remarks: string;
  leave_by_date: Record<string, 1 | 0.5>;

  added_by: string;
  requested?: {
    name: string;
    position_id: string;
    requested_at: string;
    type: string;
  };
  approved?: {
    name?: string;
    approved_on?: string;
    type?: string;
  };
  requested_by?: {
    name: string;

    grade_id?: string;
    level_id?: string;
    section_id?: string;
    stream_id?: string;
    requested_at: string;
  };
}
