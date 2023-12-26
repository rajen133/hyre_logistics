import {
  AttendanceInterface,
  EventInterface,
  NoticeInterface,
} from "interfaces";

export interface DashboardContextInterface {
  isLoading: boolean;
  details: {
    totalStudents: number;
    totalTeacher: number;
    totalStaffs: number;
  };
  attendance: {
    teacherAttendance: AttendanceInterface[];
    staffAttendance: AttendanceInterface[];
    studentAttendance: AttendanceInterface[];
  };
  events: {
    [date: string]: EventInterface[];
  };
  notices: NoticeInterface[];
  handlers: {
    getCountHandler();
    getEventHandler();
    getNoticeHandler();
  };
}
