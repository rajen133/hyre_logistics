import React, { createContext, useState } from 'react';

import moment from 'moment';
import { Api } from 'services';
import ApiUrl from 'utils/apiUrl';

import { DashboardContextInterface } from './interface';

export const DashboardContext = createContext<DashboardContextInterface>({
  isLoading: false,
  attendance: {
    studentAttendance: [],
    staffAttendance: [],
    teacherAttendance: [],
  },
  details: {
    totalStaffs: 0,
    totalStudents: 0,
    totalTeacher: 0,
  },
  notices: [],
  events: {},
  handlers: {
    getDetailsHandler() {},
  },
});

const DataContextProvider = ({ children }) => {
  const [isLoading, setLoading] = useState(false);
  const [studentAttendance, setStudentAttendance] = useState([]);
  const [staffAttendance, setStaffAttendance] = useState([]);
  const [teacherAttendance, setTeacherAttendance] = useState([]);
  const [notices, setNotices] = useState([]);
  const [events, setEvents] = useState({});
  const [details, setDetails] = useState({
    totalStaffs: 0,
    totalStudents: 0,
    totalTeacher: 0,
  });
  const { getApi } = Api();
  const handlers = {
    async getDetailsHandler() {
      try {
        setLoading(true);

        const res = await Promise.all([
          getApi(ApiUrl.count.get_staffCount),
          getApi(ApiUrl.count.get_teacherCount),
          getApi(ApiUrl.count.get_studentCount),
          getApi(ApiUrl.events.get_lists),
          getApi(ApiUrl.notices.dashboard_list),
        ]);
        let events = {};
        res[3]?.data?.forEach(e => {
          let dateString = moment(e?.date)?.format('DD MMM YYYY')?.toString();
          if (events[dateString]) {
            events[dateString] = [...events[dateString], e];
          } else {
            events[dateString] = [e];
          }
        });
        setDetails({
          totalStaffs: res?.[0]?.count || '-',
          totalStudents: res?.[2]?.count || '-',
          totalTeacher: res?.[1]?.count || '-',
        });
        setEvents(events);
        setNotices(res[4]?.data);
      } catch (err) {
      } finally {
        setLoading(false);
      }
    },
  };

  const contextValues = {
    attendance: {
      studentAttendance,
      staffAttendance,
      teacherAttendance,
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
