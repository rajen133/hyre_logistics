import { StudentAttendanceInterface } from "interfaces";
interface attendanceInterface extends Partial<StudentAttendanceInterface> {
  fullName?: string;
  roll?: string;
}

export interface StudentAttendanceFormInterface {
  grade_id?: string;
  year_id?: string;
  section_id?: string;
  subject_id?: string;
  date?: string;
  attendances: attendanceInterface[];
}
