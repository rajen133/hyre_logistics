import React, { createContext, useContext, useState } from "react";

import moment from "moment";
import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";
import {
  AttendanceStatusEnum,
  NoticeInterface,
  RoleTypeEnum,
} from "interfaces";

import { DashboardContextInterface } from "./interface";
import { useAuthorizationHook } from "hooks";

export const DashboardContext = createContext<DashboardContextInterface>({
  isLoading: false,
  isAssignmentLoading: false,
  attendance: {
    studentAttendance: [],
    staffAttendance: [],
    teacherAttendance: [],
    studentTodayAttendance: {
      absentDetails: [],
      presentDetails: [],
      lateDetails: [],
      absent: 0,
      late: 0,
      present: 0,
    },
  },
  details: {
    totalStaffs: 0,
    totalStudents: 0,
    totalTeacher: 0,
    totalSchools: 0,
  },
  myAssignments: [],
  notices: [],
  events: {},
  handlers: {
    getAssignmentHandler(query) {},
    getCountHandler() {},
    getEventHandler(query) {},
    getNoticeHandler() {},
    getStudentAttendanceHandler() {},
    getTodayAttendanceHandler(query) {},
    noticeSeenHandler(notice_id: string) {},
    addNoticeHandler(newNotice) {},
  },
});

const DataContextProvider = ({ children }) => {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { checkRoleType } = useAuthorizationHook();
  const [isLoading, setLoading] = useState(false);
  const [isAssignmentLoading, setIsAssignmentLoading] = useState(false);
  const [studentAttendance, setStudentAttendance] = useState({});
  const [studentTodayAttendance, setStudentTodayAttendance] = useState({
    absentDetails: [],
    presentDetails: [],
    lateDetails: [],
    absent: 0,
    late: 0,
    present: 0,
  });

  const [myAssignments, setMyAssignments] = useState([]);
  const [staffAttendance, setStaffAttendance] = useState([]);
  const [teacherAttendance, setTeacherAttendance] = useState([]);
  const [notices, setNotices] = useState<NoticeInterface[]>([]);
  const [events, setEvents] = useState({});
  const [details, setDetails] = useState({
    totalStaffs: 0,
    totalStudents: 0,
    totalTeacher: 0,
    totalSchools: 0,
  });
  const isLocalLevel = checkRoleType(RoleTypeEnum.LOCAL_LEVEL);
  const { getApi, postApi } = Api();
  const handlers = {
    getAssignmentHandler: async (query: any) => {
      try {
        setIsAssignmentLoading(true);
        const res = await getApi(
          apiUrl?.assignment?.get_student_assignments,
          query,
        );
        setMyAssignments(res?.data);
      } catch (err) {
      } finally {
        setIsAssignmentLoading(false);
      }
    },
    async getCountHandler() {
      try {
        const res: any = await Promise.all([
          getApi(apiUrl.count.get_staffCount),
          getApi(apiUrl.count.get_teacherCount),
          getApi(apiUrl.count.get_studentCount),
          isLocalLevel && getApi(apiUrl.count.get_schoolCount),
        ]);
        setDetails({
          totalStaffs: res?.[0]?.count || "-",
          totalStudents: res?.[2]?.count || "-",
          totalTeacher: res?.[1]?.count || "-",
          totalSchools: res?.[3]?.count || "-",
        });
      } catch (err) {
      } finally {
      }
    },
    async getEventHandler(query) {
      try {
        const res = await getApi(apiUrl.events.get_lists_dashboard, {
          ...query,
        });

        let events = {};
        res?.data?.forEach((e) => {
          let dateString = moment(e?.date)
            ?.format("DD MMM YYYY")
            ?.toString();
          if (events[dateString]) {
            events[dateString] = [...events[dateString], e];
          } else {
            events[dateString] = [e];
          }
        });
        setEvents(events);
      } catch (err) {
      } finally {
      }
    },
    async getNoticeHandler() {
      try {
        const res = await getApi(apiUrl.notices.get_dashboard_list);
        setNotices(res.data);
      } catch (err) {
      } finally {
      }
    },
    async noticeSeenHandler(notice_id: string) {
      try {
        let tempNotice = [...notices];
        let noticeIndex = tempNotice?.findIndex((e) => e?.id == notice_id);
        if (noticeIndex > -1) {
          tempNotice[noticeIndex].seen_by.push(profileDetails?.id);
        }
        setNotices(tempNotice);
        await postApi(apiUrl.notices.post_notice_seen(notice_id), {});
      } catch (err) {
      } finally {
      }
    },

    async getStudentAttendanceHandler() {
      try {
        const res = await getApi(apiUrl.studentAttendance.dashboard, {
          previous_week: 1,
        });
        if (res?.data.length > 0) {
          let data = {
            present: [0, 0, 0, 0, 0, 0],
            absent: [0, 0, 0, 0, 0, 0],
            late: [0, 0, 0, 0, 0, 0],
          };
          res?.data?.forEach((e: any) => {
            const position = new Date(e?.date).getDay();
            if (position > 5) return;
            if (e.status == 0) {
              data.absent[position] = e.total;
            }
            if (e.status === 1) {
              data.present[position] = e.total;
            }
            if (e.status === 2) {
              data.late[position] = e.total;
            }
          });
          setStudentAttendance(data);
        } else {
          setStudentAttendance([]);
        }
      } catch (err) {
      } finally {
      }
    },
    async getTodayAttendanceHandler(query) {
      try {
        const res = await getApi(apiUrl.studentAttendance.dashboard, {
          ...query,
          order_by_grades: true,
          processed: true,
        });
        let data = {
          absent: 0,
          present: 0,
          late: 0,
          absentDetails: [],
          presentDetails: [],
          lateDetails: [],
        };
        if (res?.data.length > 0) {
          res?.data?.forEach((e) => {
            if (e.status === AttendanceStatusEnum.ABSENT) {
              data.absent = e.total;
              data.absentDetails = e?.grades;
            }
            if (e.status === AttendanceStatusEnum.PRESENT) {
              data.present = e.total;
              data.presentDetails = e?.grades;
            }
            if (e.status === AttendanceStatusEnum.LATE) {
              data.late = e.total;
              data.lateDetails = e?.grades;
            }
          });
          setStudentTodayAttendance(data);
        } else {
          setStudentTodayAttendance(data);
        }
      } catch (err) {
      } finally {
      }
    },
    addNoticeHandler: (newNotice: NoticeInterface) => {
      setNotices((e) => [newNotice, ...e]);
    },
  };

  const contextValues = {
    isAssignmentLoading,
    myAssignments,
    attendance: {
      studentAttendance,
      staffAttendance,
      teacherAttendance,
      studentTodayAttendance,
    },
    notices,
    events,
    isLoading,
    details,
    handlers,
  };

  return (
    <DashboardContext.Provider value={contextValues}>
      {children}
    </DashboardContext.Provider>
  );
};

export default DataContextProvider;
