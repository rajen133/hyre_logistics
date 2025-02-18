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
export interface LeaveRequestInterface {
  id: string;
  student_id?: string;
  staff_id?: string;
  leave_type_id?: string;
  from?: string;
  to?: string;
  year_id?: string;
  batch?: string;

  date?: string;
  remarks: string;
  file?: string;
  status: LeaveRequestStatusEnum;
  approved_by: string;
  response: string;
  requested_to: string;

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
