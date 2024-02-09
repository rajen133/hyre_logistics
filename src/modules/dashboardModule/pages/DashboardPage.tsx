import React, { useContext, useEffect } from "react";
import { PageTemplate } from "templates";

import { DashboardContext, PusherContext } from "context";
import moment from "moment";
import { PusherEventEnum } from "interfaces";

import {
  AttendanceBarComponent,
  AttendancePieComponent,
  CalendarComponent,
  NoticeBoardComponent,
  TotalCardComponent,
} from "../components";

function DashboardPage() {
  const { channel } = useContext(PusherContext);
  const {
    details,
    attendance,
    notices,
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
    getCountHandler();
    getEventHandler({
      date: moment().format("YYYY-MM-DD"),
    });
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
