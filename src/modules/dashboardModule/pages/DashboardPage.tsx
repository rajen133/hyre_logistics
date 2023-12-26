import React, { useContext, useEffect } from "react";
import { PageTemplate } from "templates";
import {
  TotalCardComponent,
  NoticeBoardComponent,
  CalendarComponent,
  AttendanceComponent,
} from "../components";
import { DashboardContext } from "context";
function DashboardPage() {
  const {
    details,
    handlers: { getCountHandler, getEventHandler, getNoticeHandler },
  } = useContext(DashboardContext);
  useEffect(() => {
    getCountHandler();
    getEventHandler();
    getNoticeHandler();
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
        <div className={"grid grid-cols-5 gap-5"}>
          <div className={"flex flex-col gap-5  col-span-3"}>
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
          <div className={"col-span-2 h-full"}>
            {/*    notice board*/}
            <NoticeBoardComponent />
          </div>
        </div>
        <div className={"grid grid-cols-3 gap-5"}>
          <AttendanceComponent title={"Student Attendance"} />
          <AttendanceComponent title={"Teacher Attendance"} />
          <AttendanceComponent title={"Staff Attendance"} />
        </div>
      </div>
    </PageTemplate>
  );
}

export default DashboardPage;
