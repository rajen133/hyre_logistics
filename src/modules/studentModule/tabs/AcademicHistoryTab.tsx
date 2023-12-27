import React, { useContext } from "react";
import { OptionContext } from "context";
import { TableComponent } from "components";

import { AcademicHistoryInterface, TableColumnInterface } from "interfaces";

import { StudentContext } from "../context";

function AcademicHistoryTab() {
  const {
    optionObjects: {
      yearOptionsObject,
      gradeOptionsObject,
      sectionOptionsObject,
      houseOptionsObject,
    },
  } = useContext(OptionContext);
  const { studentDetails } = useContext(StudentContext);
  function AcademicHistoryColumn(): TableColumnInterface<AcademicHistoryInterface>[] {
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
          return <>{gradeOptionsObject[renderData?.grade_id]?.name || "-"}</>;
        },
      },
      {
        title: "Section",
        render(renderData) {
          return (
            <>{sectionOptionsObject[renderData?.section_id]?.name || "-"}</>
          );
        },
      },
      {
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
        title: "Registration No.",
        render(renderData) {
          return <>{renderData?.registration_no || "-"}</>;
        },
      },
      {
        title: "Schooling source",
        render(renderData) {
          return <>{renderData?.schooling_source || "-"}</>;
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
        let aValue: any = yearOptionsObject[a?.year_id]?.code;
        let bValue: any = yearOptionsObject[b?.year_id]?.code;
        return bValue - aValue;
      })}
      column={AcademicHistoryColumn()}
    />
  );
}

export default AcademicHistoryTab;
