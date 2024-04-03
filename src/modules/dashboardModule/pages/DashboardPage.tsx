import React, { useContext, useEffect } from "react";
import { PageTemplate } from "templates";

import { AppContext, DashboardContext, PusherContext } from "context";
import moment from "moment";
import {
  AssignmentStatusEnum,
  PermissionEnum,
  PusherEventEnum,
  RoleTypeEnum,
} from "interfaces";
import {
  AttendanceBarComponent,
  AttendancePieComponent,
  CalendarComponent,
  MyAssignmentComponent,
  NoticeBoardComponent,
  TotalCardComponent,
} from "../components";
import { useAuthorizationHook } from "hooks";
import { DateController } from "services";

function DashboardPage() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { checkRoleType, checkHaveAccess } = useAuthorizationHook();
  const haveAttendanceAccess = checkHaveAccess(
    PermissionEnum.VIEW_STUDENT_ATTENDANCE,
    null,
    "api_level_permission",
  );
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const isStaff = checkRoleType(RoleTypeEnum.OTHER_STAFF);
  const isAdmin = checkRoleType(RoleTypeEnum.ADMIN);
  const { general_channel } = useContext(PusherContext);
  const dateMode = profileDetails?.preference?.default_date;
  const SystemDate = new DateController(dateMode);

  const { lastDate, firstDate } = SystemDate.monthStartEndDateHandler(
    new Date(),
  );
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
      getAssignmentHandler,
    },
  } = useContext(DashboardContext);
  useEffect(() => {
    let dateQuery: any = {
      date: moment().format("YYYY-MM-DD"),
    };
    if (lastDate && firstDate) {
      dateQuery = {
        to: moment(new Date(lastDate)).format("YYYY-MM-DD"),
        from: moment(new Date(firstDate)).format("YYYY-MM-DD"),
      };
    }
    getEventHandler(dateQuery);
    getNoticeHandler();
    if (isAdmin) {
      getCountHandler();
    }
    if (isAdmin || haveAttendanceAccess) {
      getStudentAttendanceHandler();
      getTodaysAttendanceHandler({
        date: moment().format("YYYY-MM-DD"),
      });
    }
    if (isStudent) {
      getAssignmentHandler({
        status: AssignmentStatusEnum.PENDING,
      });
    }
  }, [isStudent, haveAttendanceAccess]);
  useEffect(() => {
    const eventName = PusherEventEnum.NOTICE;
    if (general_channel) {
      general_channel?.bind(eventName, function (data) {
        if (data?.message) {
          addNoticeHandler(data?.message);
        }
      });
    }
    return () => {
      if (general_channel) {
        general_channel?.unbind(eventName);
      }
    };
  }, [general_channel]);

  return (
    <PageTemplate transparentBg title={"Dashboard"}>
      <div className={"flex flex-col gap-5"}>
        <div className={"grid grid-cols-12 gap-5"}>
          <div className={"flex flex-col gap-5  col-span-8"}>
            {isAdmin && (
              <div className={"grid grid-cols-3 gap-5"}>
                <TotalCardComponent
                  type={"student"}
                  count={details?.totalStudents}
                />
                <TotalCardComponent
                  type={"teacher"}
                  count={details?.totalTeacher}
                />
                <TotalCardComponent
                  type={"staff"}
                  count={details?.totalStaffs}
                />
              </div>
            )}

            <div>
              <CalendarComponent />
            </div>
            {isStudent && (
              <div>
                <MyAssignmentComponent />
              </div>
            )}
          </div>
          <div className={"col-span-4 h-full"}>
            <div>
              <NoticeBoardComponent />
            </div>
          </div>
        </div>
        {(isAdmin || haveAttendanceAccess) && (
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
        )}
      </div>
    </PageTemplate>
  );
}

export default DashboardPage;
