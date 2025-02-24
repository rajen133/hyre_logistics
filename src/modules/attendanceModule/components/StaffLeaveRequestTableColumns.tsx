import React, { useContext } from "react";

import { MyMoreOptionButton, UserTableProfile } from "components";
import { OptionContext, StaffLeaveRequestContext } from "context";
import {
  BusinessPermissionEnum,
  LeaveRequestStatusEnum,
  StaffLeaveRequestInterface,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook, useDateHook } from "hooks";

function StaffLeaveRequestTableColumns({
  query,
  status,
}: {
  query?: any;
  status?: LeaveRequestStatusEnum;
}): TableColumnInterface<StaffLeaveRequestInterface>[] {
  const {
    optionObjects: { informationOptionsObject, usersEntityIdOptionsObject },
  } = useContext(OptionContext);
  const {
    handlers: {
      deleteHandler: staffLeaveRequestDeleteHandler,
      getListsHandler: getStaffLeaveRequestHandler,
    },
  } = useContext(StaffLeaveRequestContext);

  const { checkHaveAccess } = useAuthorizationHook();
  const { systemFormatDate } = useDateHook();
  const canDelete = checkHaveAccess(
    BusinessPermissionEnum.STAFF_LEAVE_REQUEST_DELETE,
  );
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Name",
      render(renderData) {
        const staffDetails = usersEntityIdOptionsObject?.[renderData?.staff_id];
        return (
          <UserTableProfile
            user_id={staffDetails?.id}
            details={{
              firstName: staffDetails?.name,
              profile: staffDetails?.image,
              role: staffDetails?.type,
            }}
          />
        );
      },
    },
    {
      title: "Type",
      render(renderData) {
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
      render(renderData) {
        return <span>{systemFormatDate(renderData?.from)}</span>;
      },
    },
    {
      title: "To",
      render(renderData) {
        return <span>{systemFormatDate(renderData?.to)}</span>;
      },
    },
    {
      title: "Leave days",
      render(renderData) {
        return <span>{renderData?.no_of_leave}</span>;
      },
    },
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
                    staffLeaveRequestDeleteHandler(renderData?.batch, {
                      onSuccess(payload?: any): any {
                        getStaffLeaveRequestHandler(query);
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

export default StaffLeaveRequestTableColumns;
