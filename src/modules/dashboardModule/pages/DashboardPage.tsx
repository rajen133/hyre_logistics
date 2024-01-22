import React, { useContext, useEffect } from "react";
import { PageTemplate } from "templates";
import {
  TotalCardComponent,
  NoticeBoardComponent,
  CalendarComponent,
  AttendanceBarComponent,
  AttendancePieComponent,
} from "../components";
import { DashboardContext } from "context";
import moment from "moment";
function DashboardPage() {
  const {
    details,
    attendance,
    handlers: {
      getCountHandler,
      getEventHandler,
      getNoticeHandler,
      getStudentAttendanceHandler,
      getTodaysAttendanceHandler,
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
