import React, { useContext } from "react";

import { MyButton } from "components";
import { OptionContext } from "context";
import { LeaveRequestInterface, TableColumnInterface } from "interfaces";

import { decodeLeaveRequestStatus } from "../helpers";

function LeaveRequestTableColumns({
  openDetailsHandler,
}: {
  openDetailsHandler(id: string);
}): TableColumnInterface<LeaveRequestInterface>[] {
  const {
    optionObjects: {
      sectionOptionsObject,
      gradeLevelOptionsObject,
      streamOptionsObject,
      gradeOptionsObject,
    },
  } = useContext(OptionContext);
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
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
        return <>{renderData?.date}</>;
      },
    },
    {
      title: "Status",
      render(renderData) {
        const { text, color } = decodeLeaveRequestStatus(renderData?.status);
        return <span className={`text-${color}-500`}>{text}</span>;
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
