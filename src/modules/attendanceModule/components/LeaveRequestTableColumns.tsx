import React, { useContext } from "react";

import { MyMoreOptionButton, UserTableProfile } from "components";
import {
  OptionContext,
  StaffLeaveRequestContext,
  StudentLeaveRequestContext,
} from "context";
import {
  BusinessPermissionEnum,
  LeaveRequestInterface,
  RoleTypeEnum,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook, useDateHook, useOptionHook } from "hooks";

function LeaveRequestTableColumns({
  isForStaff,
  query,
}: {
  isForStaff?: boolean;
  query?: any;
}): TableColumnInterface<LeaveRequestInterface>[] {
  const {
    optionObjects: {
      sectionOptionsObject,
      gradeLevelOptionsObject,
      streamOptionsObject,
      gradeOptionsObject,
      informationOptionsObject,
      usersOptionsObject,
    },
  } = useContext(OptionContext);
  const {
    handlers: {
      deleteHandler: staffLeaveRequestDeleteHandler,
      getListsHandler: getStaffLeaveRequestHandler,
    },
  } = useContext(StaffLeaveRequestContext);
  const {
    handlers: {
      deleteHandler: studentLeaveRequestDeleteHandler,
      getListsHandler: getStudentLeaveRequestHandler,
    },
  } = useContext(StudentLeaveRequestContext);

  const { checkRoleType, checkHaveAccess } = useAuthorizationHook();
  const { systemFormatDate } = useDateHook();
  const { getFormattedGradeLabelHandler } = useOptionHook();
  const isRoleStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const canDelete = isForStaff
    ? checkHaveAccess(BusinessPermissionEnum.STAFF_LEAVE_REQUEST_DELETE)
    : checkHaveAccess(BusinessPermissionEnum.LEAVE_REQUEST_DELETE);
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    ...(!isRoleStudent && !isForStaff
      ? [
          {
            title: "Student",
            render(renderData: LeaveRequestInterface) {
              return (
                <UserTableProfile
                  details={{
                    firstName: renderData?.requested_by?.name,
                  }}
                />
              );
            },
          },
          {
            title: "Grade",
            render(renderData: LeaveRequestInterface) {
              return (
                <span>
                  {getFormattedGradeLabelHandler({
                    showLabel: true,
                    grade_id: renderData?.requested_by?.grade_id,
                    section_id: renderData?.requested_by?.section_id,
                    level_id: renderData?.requested_by?.level_id,
                    stream_id: renderData?.requested_by?.stream_id,
                  })}
                </span>
              );
            },
          },
        ]
      : []),

    !isForStaff && {
      title: "Date",
      render(renderData) {
        return <>{systemFormatDate(renderData?.date)}</>;
      },
    },
    ...(isForStaff
      ? [
          {
            title: "Name",
            render(renderData: LeaveRequestInterface) {
              const staffDetails = usersOptionsObject?.[renderData?.staff_id];
              return (
                <UserTableProfile
                  user_id={staffDetails?.id}
                  details={{
                    firstName: staffDetails?.name,
                    profile: staffDetails?.image,
                  }}
                />
              );
            },
          },
          {
            title: "Leave Type",
            render(renderData: LeaveRequestInterface) {
              return (
                <span>
                  {
                    informationOptionsObject?.[renderData?.leave_type_id]
                      ?.sub_category
                  }
                </span>
              );
            },
          },
          {
            title: "From",
            render(renderData: LeaveRequestInterface) {
              return <span>{systemFormatDate(renderData?.from)}</span>;
            },
          },
          {
            title: "To",
            render(renderData: LeaveRequestInterface) {
              return <span>{systemFormatDate(renderData?.to)}</span>;
            },
          },
        ]
      : []),
    {
      title: "Remarks",
      render(renderData) {
        const remarks = renderData?.remarks;
        return (
          <>
            {remarks?.length > 25
              ? `${remarks?.slice(0, 30)}...`
              : remarks || "-"}
          </>
        );
      },
    },
    canDelete && {
      title: "",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "Delete",
                handler(): any {
                  isForStaff
                    ? staffLeaveRequestDeleteHandler(renderData?.batch, {
                        onSuccess(payload?: any): any {
                          getStaffLeaveRequestHandler(query);
                        },
                      })
                    : studentLeaveRequestDeleteHandler(renderData?.id, {
                        onSuccess(payload?: any): any {
                          getStudentLeaveRequestHandler(query);
                        },
                      });
                },
              },
            ]}
          />
        );
      },
    },
  ];
}

export default LeaveRequestTableColumns;
