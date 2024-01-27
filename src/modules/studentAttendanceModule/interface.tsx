import {
  GradeGroupFieldInterface,
  StudentAttendanceInterface,
} from "interfaces";
interface attendanceInterface extends Partial<StudentAttendanceInterface> {
  fullName?: string;
  roll?: string;
}

export interface StudentAttendanceFormInterface
  extends GradeGroupFieldInterface {
  subject_id?: string;
  date?: string;
  attendances: attendanceInterface[];
}
