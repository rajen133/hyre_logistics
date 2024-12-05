import React, { useContext } from "react";
import { TableColumnInterface } from "interfaces";

import { OptionContext } from "context";
import UseAuthorizationHook from "../../../hooks/useAuthorizationHook";

function DailyAggregateAttendanceTableColumn(): TableColumnInterface<any>[] {
  const {
    optionObjects: { gradeOptionsObject, streamOptionsObject },
  } = useContext(OptionContext);

  const { showStream } = UseAuthorizationHook();

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Grade",
      render(renderData) {
        return (
          <div className={"flex items-center gap-2"}>
            <div>{gradeOptionsObject?.[renderData?.grade_id]?.name}</div>
            {showStream && (
              <div>{streamOptionsObject?.[renderData?.stream_id]?.name}</div>
            )}
          </div>
        );
      },
    },

    {
      title: "Absent",
      render(renderData) {
        return <div>{renderData?.absent || 0}</div>;
      },
    },
    {
      title: "Present",
      render(renderData) {
        return <div>{renderData?.present || 0}</div>;
      },
    },
    {
      title: "Late",
      render(renderData) {
        return <div>{renderData?.late || 0}</div>;
      },
    },
  ];
}

export default DailyAggregateAttendanceTableColumn;
