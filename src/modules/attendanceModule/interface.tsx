import { GradeGroupFormFieldInterface, AttendanceInterface } from "interfaces";
interface attendanceInterface extends Partial<AttendanceInterface> {
  fullName?: string;
  roll?: string;
}

export interface StudentAttendanceFormInterface
  extends GradeGroupFormFieldInterface {
  subject_id?: string;
  date?: string;
  attendances: attendanceInterface[];
}
