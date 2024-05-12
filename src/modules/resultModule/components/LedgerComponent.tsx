import React, { useContext, useMemo } from "react";
import { useFormikContext } from "formik";
import { useOptionHook } from "hooks";
import { OptionContext } from "context";

import {
  LedgerFilterFormInterface,
  ReportExamSubjectsInterface,
  ResultInterface,
} from "../interfaces";
import { Table } from "antd";
import { ReportDataContext } from "../context";
import { Excel } from "antd-table-saveas-excel";
import { LedgerFilterComponent } from "./index";

function LedgerComponent() {
  const { values } = useFormikContext<LedgerFilterFormInterface>();
  const { report } = useContext(ReportDataContext);
  const {
    optionObjects: { subjectOptionsObject },
  } = useContext(OptionContext);
  const { gradeExamOptions } = useOptionHook({
    year_id: values?.year_id,
    grade_id: values?.grade_id,
    fetchGradeExam: true,
  });
  const examSubjects: ReportExamSubjectsInterface[] = useMemo(() => {
    let subjects = [];
    const examSubjects = gradeExamOptions?.find(
      (e) => e?.exam_id === values?.exam_id,
    )?.details;
    if (!examSubjects) {
      return [];
    }
    examSubjects?.forEach((e) => {
      subjects?.push({
        id: e?.subject_id,
        name: subjectOptionsObject?.[e?.subject_id]?.name || "-",
        haveTH: !!e?.credit_hour?.th,
        havePR: !!e?.credit_hour?.pr,
        haveCAS: !!e?.credit_hour?.cas,
      });
    });
    return subjects;
  }, [values?.exam_id, values?.grade_id]);
  let tableColumns: any = useMemo(() => {
    const tableColsTitle = [
      "MARKS OBTAINED",
      "MARKS OUT OF 100",
      "GRADE POINT",
      "GRADE",
    ];
    const tableColsDataIndex = [
      "obtained_marks",
      "percentage",
      "grade_points",
      "obtained_grades",
    ];
    const tableColsIndex = [
      values?.show_mark_obtained,
      values?.show_marks_out_of_100,
      values?.show_grade_point,
      values?.show_grade,
    ];
    const tempCols = [
      {
        key: 1,
        title: "S.No.",
        width: 60,
        dataIndex: "key",
      },
      {
        key: 2,
        title: "Name of Students",
        dataIndex: "full_name",
        ellipse: true,
      },
      {
        key: 3,
        title: "Symbol No.",
        dataIndex: "symbol_no",
      },
      ...tableColsIndex
        ?.map((tableCol, tableIndex) => {
          if (!tableCol) return;
          return {
            key: 3 + tableIndex,
            title: tableColsTitle[tableIndex],
            children: examSubjects?.map((exam_subject, index) => {
              const cols = [
                exam_subject?.haveTH,
                exam_subject?.havePR,
                exam_subject?.haveCAS,
                true,
              ]; // 0->TH,1->PR,2->CAS,3->Total
              const colsTitle = ["TH", "PR", "CAS", "TOTAL"];
              return {
                title: exam_subject?.name,
                key: index + tableColsTitle[tableIndex],
                width: exam_subject?.name?.length * 4,
                ellipse: true,
                children: cols
                  ?.map((_e, colsKey) => {
                    if (!_e) return null;
                    return {
                      title: colsTitle[colsKey],
                      key: index + colsTitle[colsKey],
                      dataIndex: "result",
                      render: (results) => {
                        const resultDetails: ResultInterface = results?.find(
                          (r) => r?.subject?.id == exam_subject?._id,
                        );
                        switch (colsKey) {
                          case 0:
                            return (
                              resultDetails?.[tableColsDataIndex[tableIndex]]
                                ?.th || "-"
                            );
                          case 1:
                            return (
                              resultDetails?.[tableColsDataIndex[tableIndex]]
                                ?.pr || "-"
                            );
                          case 2:
                            return (
                              resultDetails?.[tableColsDataIndex[tableIndex]]
                                ?.cas || "-"
                            );
                          case 3:
                            return (
                              resultDetails?.[tableColsDataIndex[tableIndex]]
                                ?.total || "-"
                            );
                          default:
                            return "-";
                        }
                      },
                    };
                  })
                  ?.filter((e) => e),
              };
            }),
          };
        })
        ?.filter((e) => e),
      {
        key: 8 + "gpa",
        title: "GPA",
        dataIndex: "gpa",
      },
      {
        key: 9 + "remarks",
        title: "Remarks",
        dataIndex: "gpa",
      },
    ];
    return tempCols?.filter((e) => e);
  }, [
    examSubjects,
    examSubjects,
    values?.show_mark_obtained,
    values?.show_grade,
    values?.show_grade_point,
    values?.show_marks_out_of_100,
  ]);
  const hasReportData =
    typeof report === "object" && Object.values(report)?.length > 0;
  const data: any =
    hasReportData &&
    Object.values(report?.results)?.map((e, index) => ({
      ...e,
      key: index + 1,
    }));
  const exportHandler = () => {
    const excel = new Excel();
    excel.defaultTheadCellStyle = {
      background: "f1f1f1",
      color: "black",
      fontSize: 12,
      bold: true,
      border: true,
      v: "center",
      wrapText: true,
    };
    excel
      .addSheet("ledger")
      .addColumns(tableColumns)
      .addDataSource(data)

      .saveAs("ledger.xlsx");
  };
  return (
    <>
      <LedgerFilterComponent
        from={"ledger"}
        printHandler={hasReportData && exportHandler}
      />
      {data?.length && values?.grade_id && values?.exam_id ? (
        <div className={"overflow-x-scroll w-full"}>
          <Table
            bordered
            dataSource={data}
            columns={tableColumns}
            pagination={false}
          />
        </div>
      ) : (
        <div className={"text-center text-[14px] text-gray-500"}>
          <span>No report found</span>
        </div>
      )}
    </>
  );
}

export default LedgerComponent;
