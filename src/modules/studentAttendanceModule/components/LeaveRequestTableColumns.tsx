import React, { useContext } from "react";

import { MyButton } from "components";
import { OptionContext } from "context";
import {
  LeaveRequestInterface,
  RoleTypeEnum,
  TableColumnInterface,
} from "interfaces";

import { decodeLeaveRequestStatus } from "../helpers";
import { useAuthorizationHook, useDateHook } from "hooks";

function LeaveRequestTableColumns({
  openDetailsHandler,
}: {
  openDetailsHandler(id: string): any;
}): TableColumnInterface<LeaveRequestInterface>[] {
  const {
    optionObjects: {
      sectionOptionsObject,
      gradeLevelOptionsObject,
      streamOptionsObject,
      gradeOptionsObject,
    },
  } = useContext(OptionContext);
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
    !isRoleStudent && {
      title: "Student Name",
      render(renderData) {
        const gradeDetails = `${
          renderData?.requested_by?.grade_id
            ? gradeOptionsObject?.[renderData?.requested_by?.grade_id]?.name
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
    {
      title: "Date",
      render(renderData) {
        return <>{systemFormatDate(renderData?.date)}</>;
      },
    },
    {
      title: "Status",
      render(renderData) {
        const { text, color } = decodeLeaveRequestStatus(renderData?.status);
        return (
          <div className={"flex items-start "}>
            <div
              style={{
                backgroundColor: color,
              }}
              className={`text-[12px] rounded-sm px-2 text-white`}
            >
              {text}
            </div>
          </div>
        );
      },
    },
    {
      title: "Remarks",
      render(renderData) {
        const remarks = renderData?.remarks;
        return (
          <>
            {remarks?.length > 25
              ? `${remarks?.slice(0, 20)}...`
              : remarks || "-"}
          </>
        );
      },
    },
    {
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
