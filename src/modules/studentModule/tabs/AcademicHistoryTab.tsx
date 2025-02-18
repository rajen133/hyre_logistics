import React, { useContext } from "react";
import { AppContext, OptionContext } from "context";
import { TableComponent } from "components";

import { AcademicHistoryInterface, TableColumnInterface } from "interfaces";

import { StudentContext } from "../context";
import { useAuthorizationHook, useOptionHook } from "hooks";

function AcademicHistoryTab() {
  const {
    optionObjects: { yearOptionsObject, houseOptionsObject },
  } = useContext(OptionContext);
  const { getFormattedGradeLabelHandler } = useOptionHook();
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { studentDetails } = useContext(StudentContext);
  function AcademicHistoryColumn(): TableColumnInterface<AcademicHistoryInterface>[] {
    const { showHouse } = useAuthorizationHook();
    return [
      {
        title: "S.N",
        render(renderData, key) {
          return <span>{key + 1}.</span>;
        },
      },
      {
        title: "Year",
        render(renderData) {
          return <>{yearOptionsObject[renderData?.year_id]?.name || "-"}</>;
        },
      },
      {
        title: "Grade",
        render(renderData) {
          return (
            <span>
              {getFormattedGradeLabelHandler({
                showLabel: true,
                grade_id: renderData?.grade_id,
                section_id: renderData?.section_id,
                level_id: renderData?.level_id,
                stream_id: renderData?.stream_id,
              })}
            </span>
          );
        },
      },
      showHouse && {
        title: "House",
        render(renderData) {
          return <>{houseOptionsObject[renderData?.house_id]?.name || "-"}</>;
        },
      },
      {
        title: "Roll No.",
        render(renderData) {
          return <>{renderData?.roll_no || "-"}</>;
        },
      },
      {
        title: "Symbol No.",
        render(renderData) {
          return <>{renderData?.symbol_no || "-"}</>;
        },
      },
      {
        title: "Total Attendance",
        render(renderData) {
          return <>{renderData?.total_attendance || "-"}</>;
        },
      },
      {
        title: "GPA",
        render(renderData) {
          return <>{renderData?.gpa || "-"}</>;
        },
      },
      {
        title: "Percentage",
        render(renderData) {
          return <>{renderData?.percentage || "-"}</>;
        },
      },
    ];
  }

  return (
    <TableComponent
      dataSource={studentDetails?.academic_histories?.sort((a, b) => {
        let aValue: any = yearOptionsObject[a?.year_id]?.name;
        let bValue: any = yearOptionsObject[b?.year_id]?.name;
        return bValue - aValue;
      })}
      column={AcademicHistoryColumn()}
    />
  );
}

export default AcademicHistoryTab;
