import React, { useContext, useEffect } from "react";
import { PageTemplate } from "templates";

import { AppContext, DashboardContext, PusherContext } from "context";
import moment from "moment";
import { DateTypeEum, PusherEventEnum } from "interfaces";
import { getMonthFirstLastDateHandler } from "react-ad-bs-calendar";
import {
  AttendanceBarComponent,
  AttendancePieComponent,
  CalendarComponent,
  NoticeBoardComponent,
  TotalCardComponent,
} from "../components";

function DashboardPage() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { channel } = useContext(PusherContext);
  const { lastDate: monthLastDate, firstDate: monthFirstDate } =
    getMonthFirstLastDateHandler({
      ad_date: {
        year: new Date().getFullYear(),
        day: new Date().getDay(),
        month: new Date().getMonth() + 1,
      },
      mode:
        profileDetails?.preference?.default_date == DateTypeEum.NEPALI
          ? "BS"
          : "AD",
    });
  const {
    details,
    attendance,
    handlers: {
      getCountHandler,
      getEventHandler,
      getNoticeHandler,
      getStudentAttendanceHandler,
      getTodaysAttendanceHandler,
      addNoticeHandler,
    },
  } = useContext(DashboardContext);
  useEffect(() => {
    let dateQuery: any = {
      date: moment().format("YYYY-MM-DD"),
    };
    if (monthLastDate && monthFirstDate) {
      dateQuery = {
        to: moment(new Date(monthLastDate)).format("YYYY-MM-DD"),
        from: moment(new Date(monthFirstDate)).format("YYYY-MM-DD"),
      };
    }
    getCountHandler();
    getEventHandler(dateQuery);
    getNoticeHandler();
    getStudentAttendanceHandler();
    getTodaysAttendanceHandler({
      date: moment().format("YYYY-MM-DD"),
    });
  }, []);
  useEffect(() => {
    const eventName = PusherEventEnum.NOTICE;
    if (channel) {
      channel?.bind(eventName, function (data) {
        if (data?.message) {
          addNoticeHandler(data?.message);
        }
      });
    }
    return () => {
      if (channel) {
        channel?.unbind(eventName);
      }
    };
  }, [channel]);

  return (
    <PageTemplate transparentBg title={"Dashboard"}>
      <div className={"flex flex-col gap-5"}>
        <div className={"grid grid-cols-12 gap-5"}>
          <div className={"flex flex-col gap-5  col-span-8"}>
            <div className={"grid grid-cols-3 gap-5"}>
              <TotalCardComponent
                type={"student"}
                count={details?.totalStudents}
              />
              <TotalCardComponent
                type={"teacher"}
                count={details?.totalTeacher}
              />
              <TotalCardComponent type={"staff"} count={details?.totalStaffs} />
            </div>
            <div>
              <CalendarComponent />
            </div>
          </div>
          <div className={"col-span-4 h-full"}>
            <NoticeBoardComponent />
          </div>
        </div>
        <div className={"grid grid-cols-12 gap-5"}>
          <div className="col-span-4">
            <AttendancePieComponent
              title={"Student Attendance - Today "}
              attendanceData={attendance.studentTodaysAttendance}
            />
          </div>
          <div className="col-span-8">
            <AttendanceBarComponent
              title={"Student Attendance - Last week"}
              attendanceData={attendance.studentAttendance}
            />
          </div>
        </div>
      </div>
    </PageTemplate>
  );
}

export default DashboardPage;
