import React, { useContext } from "react";

import { MyMoreOptionButton, UserTableProfile } from "components";
import { StudentLeaveRequestContext } from "context";
import {
  BusinessPermissionEnum,
  LeaveRequestStatusEnum,
  RoleTypeEnum,
  StudentLeaveRequestInterface,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook, useDateHook } from "hooks";

function StudentLeaveRequestTableColumns({
  query,
  status,
}: {
  query?: any;
  status?: LeaveRequestStatusEnum;
}): TableColumnInterface<StudentLeaveRequestInterface>[] {
  const {
    handlers: {
      deleteHandler: studentLeaveRequestDeleteHandler,
      getListsHandler: getStudentLeaveRequestHandler,
    },
  } = useContext(StudentLeaveRequestContext);

  const { checkRoleType, checkHaveAccess } = useAuthorizationHook();
  const { systemFormatDate } = useDateHook();
  const isRoleStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const canDelete = checkHaveAccess(
    BusinessPermissionEnum.LEAVE_REQUEST_DELETE,
  );
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    !isRoleStudent && {
      title: "Name of Student",
      render(renderData) {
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
      title: "Request Submission Date",
      render(renderData) {
        return <>{systemFormatDate(renderData?.requested_by?.requested_at)}</>;
      },
    },
    {
      title: "Leave Date",
      render(renderData) {
        return <>{systemFormatDate(renderData?.date)}</>;
      },
    },
    {
      title: "Reason for Leave",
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
    canDelete &&
      status === LeaveRequestStatusEnum.PENDING && {
        title: "",
        render(renderData) {
          return (
            <MyMoreOptionButton
              options={[
                {
                  name: "Delete",
                  handler(): any {
                    studentLeaveRequestDeleteHandler(renderData?.id, {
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

export default StudentLeaveRequestTableColumns;
