import React, { useContext, useEffect } from "react";
import { PageTemplate } from "templates";

import {
  AppContext,
  DashboardContext,
  PusherContext,
  StaffLeaveRequestContext,
  StudentLeaveRequestContext,
} from "context";
import moment from "moment";
import {
  AssignmentStatusEnum,
  BusinessPermissionEnum,
  PermissionEnum,
  PusherEventEnum,
  RoleTypeEnum,
} from "interfaces";
import {
  AttendanceBarComponent,
  AttendancePieComponent,
  CalendarComponent,
  LeaveRequestComponent,
  MyAssignmentComponent,
  NoticeBoardComponent,
  TodayRoutineComponent,
  TotalCardComponent,
} from "../components";
import { useAuthorizationHook } from "hooks";
import { DateController } from "services";
import staffLeaveRequestContext from "../../../context/moduleContext/StaffLeaveRequestContext";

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
  const canAccessStudentLeaveRequest = checkHaveAccess(
    BusinessPermissionEnum.LEAVE_REQUEST_VIEW,
  );
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const isStaff = checkRoleType([
    RoleTypeEnum.OTHER_STAFF,
    RoleTypeEnum.TEACHER,
    RoleTypeEnum.STAFF,
  ]);
  const isAdmin = checkRoleType(RoleTypeEnum.ADMIN);
  const isSuperAdmin = checkRoleType(RoleTypeEnum.SUPER_ADMIN);
  const isLocalLevel = checkRoleType(RoleTypeEnum.LOCAL_LEVEL);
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
      getTodayAttendanceHandler,
      addNoticeHandler,
      getAssignmentHandler,
    },
  } = useContext(DashboardContext);
  const {
    handlers: { getListsHandler: getStudentLeaveRequestHandler },
  } = useContext(StudentLeaveRequestContext);
  const {
    handlers: { getListsHandler: getStaffLeaveRequestHandler },
  } = useContext(StaffLeaveRequestContext);
  useEffect(() => {
    (async () => {
      try {
        let dateQuery: any = {
          date: moment().format("YYYY-MM-DD"),
        };
        if (lastDate && firstDate) {
          dateQuery = {
            to: moment(new Date(lastDate)).format("YYYY-MM-DD"),
            from: moment(new Date(firstDate)).format("YYYY-MM-DD"),
          };
        }
        await Promise.all([
          !isSuperAdmin && getEventHandler(dateQuery),
          !isSuperAdmin && getNoticeHandler(),
          ...(isAdmin || isLocalLevel ? [getCountHandler()] : []),
          ...(canAccessStudentLeaveRequest
            ? [getStudentLeaveRequestHandler()]
            : []),
          ...(isAdmin ? [getStaffLeaveRequestHandler()] : []),
          ...(isAdmin || haveAttendanceAccess
            ? [
                getStudentAttendanceHandler(),
                getTodayAttendanceHandler({
                  date: moment().format("YYYY-MM-DD"),
                }),
              ]
            : []),
          ...(isStudent
            ? [
                getAssignmentHandler({
                  status: AssignmentStatusEnum.PENDING,
                }),
              ]
            : []),
        ]);
      } catch (err) {}
    })();
  }, [
    isStudent,
    haveAttendanceAccess,
    canAccessStudentLeaveRequest,
    isAdmin,
    isSuperAdmin,
  ]);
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
      <div className={"flex flex-col gap-4"}>
        <div className={"grid grid-cols-12 gap-4"}>
          <div
            className={`flex flex-col gap-4  ${
              isLocalLevel ? " col-span-12" : " col-span-8"
            }`}
          >
            {(isAdmin || isLocalLevel) && (
              <div
                className={`grid ${
                  isLocalLevel ? "grid-cols-4" : "grid-cols-3"
                }  gap-2`}
              >
                {isLocalLevel && (
                  <TotalCardComponent
                    type={"school"}
                    count={details?.totalSchools}
                  />
                )}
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

            {!isLocalLevel && (
              <div>
                <CalendarComponent
                  eventHeight={`${
                    canAccessStudentLeaveRequest || isAdmin
                      ? "h-[490px]"
                      : "h-[340px]"
                  }  `}
                />
              </div>
            )}
            {isStaff && <TodayRoutineComponent />}
            {isStudent && (
              <div>
                <MyAssignmentComponent />
              </div>
            )}
          </div>
          <div className={"flex flex-col gap-5 col-span-4 h-full"}>
            {!(isSuperAdmin || isLocalLevel) && (
              <div
                className={`${
                  (canAccessStudentLeaveRequest || isAdmin) && `h-[300px]`
                }`}
              >
                <NoticeBoardComponent />
              </div>
            )}
            {(isAdmin || canAccessStudentLeaveRequest) && (
              <div className={"h-[300px]"}>
                <LeaveRequestComponent />
              </div>
            )}
          </div>
        </div>
        {(isAdmin || haveAttendanceAccess) && (
          <div className={"grid grid-cols-12 gap-5"}>
            <div className="col-span-4">
              <AttendancePieComponent title={"Student Attendance - Today "} />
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
