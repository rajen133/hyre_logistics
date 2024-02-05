import React, { createContext, useContext, useState } from "react";

import moment from "moment";
import { Api } from "services";
import { NoticeInterface } from "interfaces";

import ApiUrl from "utils/apiUrl";

import { DashboardContextInterface } from "./interface";
import { AppContext } from "../appContext";

export const DashboardContext = createContext<DashboardContextInterface>({
  isLoading: false,
  attendance: {
    studentAttendance: [],
    staffAttendance: [],
    teacherAttendance: [],
    studentTodaysAttendance: [],
  },
  details: {
    totalStaffs: 0,
    totalStudents: 0,
    totalTeacher: 0,
  },
  notices: [],
  events: {},
  handlers: {
    getCountHandler() {},
    getEventHandler(query) {},
    getNoticeHandler() {},
    getStudentAttendanceHandler() {},
    getTodaysAttendanceHandler(query) {},
    noticeSeenHandler(notice_id: string) {},
  },
});

const DataContextProvider = ({ children }) => {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [studentAttendance, setStudentAttendance] = useState({});
  const [studentTodaysAttendance, setStudentTodaysAttendance] = useState({});

  const [staffAttendance, setStaffAttendance] = useState([]);
  const [teacherAttendance, setTeacherAttendance] = useState([]);
  const [notices, setNotices] = useState<NoticeInterface[]>([]);
  const [events, setEvents] = useState({});
  const [details, setDetails] = useState({
    totalStaffs: 0,
    totalStudents: 0,
    totalTeacher: 0,
  });
  const { getApi, postApi } = Api();
  const handlers = {
    async getCountHandler() {
      try {
        const res = await Promise.all([
          getApi(ApiUrl.count.get_staffCount),
          getApi(ApiUrl.count.get_teacherCount),
          getApi(ApiUrl.count.get_studentCount),
        ]);
        setDetails({
          totalStaffs: res?.[0]?.count || "-",
          totalStudents: res?.[2]?.count || "-",
          totalTeacher: res?.[1]?.count || "-",
        });
      } catch (err) {
      } finally {
      }
    },
    async getEventHandler(query) {
      try {
        const res = await getApi(ApiUrl.events.get_lists_dashboard, {
          ...query,
        });

        let events = {};
        res?.data?.forEach((e) => {
          let dateString = moment(e?.date)?.format("DD MMM YYYY")?.toString();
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
        const res = await getApi(ApiUrl.notices.get_dashboard_list);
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
        await postApi(ApiUrl.notices.post_notice_seen(notice_id), {});
      } catch (err) {
      } finally {
      }
    },

    async getStudentAttendanceHandler() {
      try {
        const res = await getApi(
          ApiUrl.studentAttendance.dashboard + "?previous_week=1"
        );
        if (res?.data.length > 0) {
          let data = {
            present: [],
            absent: [],
            late: [],
          };
          res?.data?.forEach((e) => {
            if (e.status === 0) {
              data.absent.push(e.total);
            }
            if (e.status === 1) {
              data.present.push(e.total);
            }
            if (e.status === 2) {
              data.late.push(e.total);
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
    async getTodaysAttendanceHandler(query) {
      try {
        const res = await getApi(ApiUrl.studentAttendance.dashboard, {
          ...query,
        });
        let data = {
          absent: 0,
          present: 0,
          late: 0,
        };
        if (res?.data.length > 0) {
          res?.data?.forEach((e) => {
            if (e.status === 0) {
              data.absent = e.total;
            }
            if (e.status === 1) {
              data.present = e.total;
            }
            if (e.status === 2) {
              data.late = e.total;
            }
          });
          setStudentTodaysAttendance(data);
        } else {
          setStudentTodaysAttendance({});
        }
      } catch (err) {
      } finally {
      }
    },
  };

  const contextValues = {
    attendance: {
      studentAttendance,
      staffAttendance,
      teacherAttendance,
      studentTodaysAttendance,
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
