import React, { useContext } from "react";

import { MyButton, MyMoreOptionButton, UserTableProfile } from "components";
import { AppContext, OptionContext } from "context";
import {
  LeaveRequestInterface,
  RoleTypeEnum,
  TableColumnInterface,
} from "interfaces";

import { useAuthorizationHook, useDateHook } from "hooks";
import { StaffLeaveRequestContext } from "../context";

function LeaveRequestTableColumns({
  openDetailsHandler,
  isForStaff,
}: {
  openDetailsHandler(id: string): any;
  isForStaff?: boolean;
}): TableColumnInterface<LeaveRequestInterface>[] {
  const {
    optionObjects: {
      sectionOptionsObject,
      gradeLevelOptionsObject,
      streamOptionsObject,
      gradeOptionsObject,
      informationOptionsObject,
      staffOptionsObject,
    },
  } = useContext(OptionContext);
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(StaffLeaveRequestContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { checkRoleType } = useAuthorizationHook();
  const { systemFormatDate } = useDateHook();
  const isRoleStudent = checkRoleType(RoleTypeEnum.STUDENT);
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    !isRoleStudent &&
      !isForStaff && {
        title: "Student Name",
        render(renderData) {
          const gradeDetails = `${
            renderData?.requested_by?.grade_id
              ? gradeOptionsObject?.[renderData?.requested_by?.grade_id]
                  ?.name || ""
              : "-"
          }${
            renderData?.requested_by?.level_id
              ? `-${
                  gradeLevelOptionsObject?.[renderData?.requested_by?.level_id]
                    ?.name || "-"
                }`
              : ""
          }${
            renderData?.requested_by?.stream_id
              ? `-${
                  streamOptionsObject?.[renderData?.requested_by?.stream_id]
                    ?.name || "-"
                }`
              : ""
          }${
            renderData?.requested_by?.section_id
              ? `-${
                  sectionOptionsObject?.[renderData?.requested_by?.section_id]
                    ?.name || "-"
                }`
              : ""
          }`;
          return (
            <>
              {renderData?.requested_by?.name || "-"} ({gradeDetails})
            </>
          );
        },
      },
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
              const staffDetails = staffOptionsObject?.[renderData?.staff_id];
              return (
                <UserTableProfile
                  details={{
                    firstName: staffDetails?.first_name,
                    middleName: staffDetails?.middle_name,
                    lastName: staffDetails?.last_name,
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
    isForStaff
      ? {
          title: "",
          render(renderData) {
            const canEdit = renderData?.staff_id === profileDetails?.id;
            return (
              <MyMoreOptionButton
                options={[
                  {
                    name: "View",
                    handler(): any {
                      openDetailsHandler(renderData?.id);
                    },
                  },
                  canEdit && {
                    name: "Delete",
                    handler(): any {
                      deleteHandler(renderData?.id, {
                        onSuccess(payload?: any): any {
                          getListsHandler();
                        },
                      });
                    },
                  },
                ]}
              />
            );
          },
        }
      : {
          title: "",
          render(renderData) {
            return (
              <>
                <MyButton
                  name={"View"}
                  isOutline
                  size={"sm"}
                  colorType={"blue"}
                  onClick={() => openDetailsHandler(renderData?.id)}
                />
              </>
            );
          },
        },
  ];
}

export default LeaveRequestTableColumns;
