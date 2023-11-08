import React, { useContext } from "react";
import { OptionContext } from "context";

import "./styles.css";
import { NameValueComponent } from "components";
import { DataContext } from "../context";
import moment from "moment";

function GradeExamDetails() {
  const {
    optionObjects: {
      subjectOptionsObject,
      yearOptionsObject,
      examOptionsObject,
      gradeOptionsObject,
    },
  } = useContext(OptionContext);
  const { details } = useContext(DataContext);

  return (
    <div className={"flex flex-col gap-5 overflow-x-scroll"}>
      <div className={"grid items-start grid-cols-3 gap-5"}>
        <NameValueComponent
          name={"Year"}
          value={yearOptionsObject[details?.year_id]?.name || "-"}
        />
        <NameValueComponent
          name={"Grade"}
          value={gradeOptionsObject[details?.grade_id]?.name || "-"}
        />
        <NameValueComponent
          name={"Exam"}
          value={examOptionsObject[details?.exam_id]?.name || "-"}
        />
      </div>

      <table
        className={
          "grade_exam_table table rounded-full text-left  text-[14px] rounded-md  table-auto overflow-x-scroll"
        }
      >
        <thead
          className={"select-none bg-gray-50 border-b-2 whitespace-nowrap"}
        >
          <tr className={"border"}>
            <th rowSpan={2} className={"text-center "}>
              Subjects
            </th>
            <th colSpan={3} className={"text-center "}>
              Theory
            </th>
            <th colSpan={3} className={"text-center "}>
              Practical
            </th>
            <th rowSpan={2} className={"text-center "}>
              Date
            </th>
            <th colSpan={2} className={"text-center "}>
              Time
            </th>
          </tr>
          <tr className={"border"}>
            <th>Credit Hour</th>
            <th>Full Marks</th>
            <th>Pass Marks</th>
            <th>Credit Hour</th>
            <th>Full Marks</th>
            <th>Pass Marks</th>
            <th>Start</th>
            <th>End</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(details?.details) &&
            details?.details?.map((e, key) => {
              return (
                <tr className={""} key={key}>
                  <td className={"max-w-[150px]"}>
                    {subjectOptionsObject[e?.subject_id]?.name}
                  </td>
                  <td>
                    <span>{e?.credit_hour?.th_credit_hour}</span>
                  </td>{" "}
                  <td>
                    <span>{e?.full_marks?.th_full_marks}</span>
                  </td>
                  <td>
                    <span>{e?.pass_marks?.th_pass_marks}</span>
                  </td>
                  <td>
                    <span>{e?.credit_hour?.pr_credit_hour}</span>
                  </td>{" "}
                  <td>
                    <span>{e?.full_marks?.pr_full_marks}</span>
                  </td>
                  <td>
                    <span>{e?.pass_marks?.pr_pass_marks}</span>
                  </td>
                  <td>
                    <span>{e?.date}</span>
                  </td>{" "}
                  <td>
                    <span>
                      {moment(e?.date + " " + e?.start_time).format("hh:mm A")}
                    </span>
                  </td>
                  <td>
                    {moment(e?.date + " " + e?.end_time).format("hh:mm A")}
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
}

export default GradeExamDetails;
