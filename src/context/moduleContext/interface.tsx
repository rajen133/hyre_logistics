import {
  AssignmentInterface,
  DashboardAttendanceInterface,
  EventInterface,
  NoticeInterface,
} from "interfaces";

export interface DashboardContextInterface {
  isLoading: boolean;
  isAssignmentLoading: boolean;
  details: {
    totalStudents: number;
    totalTeacher: number;
    totalStaffs: number;
    totalSchools: number;
  };
  attendance: {
    teacherAttendance: DashboardAttendanceInterface[];
    staffAttendance: DashboardAttendanceInterface[];
    studentAttendance: {};
    studentTodayAttendance: {
      absent: number;
      present: number;
      late: number;
      absentDetails: {
        grade_id: string;
        level_id: string;
        stream_id: string;
        total: number;
      }[];
      presentDetails: {
        grade_id: string;
        level_id: string;
        stream_id: string;
        total: number;
      }[];
      lateDetails: {
        grade_id: string;
        level_id: string;
        stream_id: string;
        total: number;
      }[];
    };
  };
  events: {
    [date: string]: EventInterface[];
  };
  myAssignments: AssignmentInterface[];
  notices: NoticeInterface[];
  handlers: {
    getCountHandler(): any;
    getEventHandler(query: any): any;
    getAssignmentHandler(query: any): any;
    getNoticeHandler(): any;
    getStudentAttendanceHandler(): any;
    getTodayAttendanceHandler(query: any): any;
    noticeSeenHandler(notice_id: string): any;
    addNoticeHandler(notice: NoticeInterface): any;
  };
}
