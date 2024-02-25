import { GradeGroupFieldInterface, AttendanceInterface } from "interfaces";
interface attendanceInterface extends Partial<AttendanceInterface> {
  fullName?: string;
  roll?: string;
}

export interface StudentAttendanceFormInterface
  extends GradeGroupFieldInterface {
  subject_id?: string;
  date?: string;
  attendances: attendanceInterface[];
}
