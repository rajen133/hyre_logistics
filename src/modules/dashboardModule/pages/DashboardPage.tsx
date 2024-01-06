import React, { useContext, useEffect } from "react";
import { PageTemplate } from "templates";
import {
  TotalCardComponent,
  NoticeBoardComponent,
  CalendarComponent,
  AttendanceComponent,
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
    },
  } = useContext(DashboardContext);
  useEffect(() => {
    getCountHandler();
    getEventHandler({
      date: moment().format("YYYY-MM-DD"),
    });
    getNoticeHandler();
    getStudentAttendanceHandler();
  }, []);
  return (
    <PageTemplate
      transparentBg
      isFloatingLogButton
      title={"Dashboard"}
      breadcrumb={[
        {
          name: "Dashboard",
        },
      ]}
    >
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
              {/*    calendar*/}
              <CalendarComponent />
            </div>
          </div>
          <div className={"col-span-4 h-full"}>
            {/*    notice board*/}
            <NoticeBoardComponent />
          </div>
        </div>
        <div className={"grid grid-cols-3 gap-5"}>
          <AttendanceComponent
            title={"Student Attendance"}
            attendanceData={attendance.studentAttendance}
          />
          <AttendanceComponent
            title={"Teacher Attendance"}
            attendanceData={[]}
          />
          <AttendanceComponent title={"Staff Attendance"} attendanceData={[]} />
        </div>
      </div>
    </PageTemplate>
  );
}

export default DashboardPage;
