export enum AttendanceStatusEnum {
  onTime = 1,
  late = 2,
}
export interface StudentAttendanceInterface {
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
