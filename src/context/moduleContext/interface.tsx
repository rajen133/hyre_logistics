import {
  DashboardAttendanceInterface,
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
    teacherAttendance: DashboardAttendanceInterface[];
    staffAttendance: DashboardAttendanceInterface[];
    studentAttendance: {};
    studentTodaysAttendance: {};
  };
  events: {
    [date: string]: EventInterface[];
  };
  notices: NoticeInterface[];
  handlers: {
    getCountHandler();
    getEventHandler(query);
    getNoticeHandler();
    getStudentAttendanceHandler();
    getTodaysAttendanceHandler(query);
    noticeSeenHandler(notice_id: string);
    addNoticeHandler(notice: NoticeInterface);
  };
}
