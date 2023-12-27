import React, { useContext } from "react";
import { OptionContext } from "context";

import "./styles.css";
import moment from "moment";
import { GradeExamInterface } from "interfaces";

function GradeExamDetails({ details }: { details: GradeExamInterface }) {
  const {
    optionObjects: {
      subjectOptionsObject,
      yearOptionsObject,
      examOptionsObject,
    },
  } = useContext(OptionContext);
  const captionLabel = `${examOptionsObject[details?.exam_id]?.name || "-"} - ${
    yearOptionsObject[details?.year_id]?.name || ""
  }`;
  return (
    <div className={"flex flex-col gap-5 overflow-x-scroll"}>
      <table
        className={
          "grade_exam_table table rounded-full text-left  text-[14px] rounded-md  table-auto overflow-x-scroll"
        }
      >
        <caption className={"table-caption my-2"}>{captionLabel}</caption>
        <thead
          className={"select-none bg-gray-50 border-b-2 whitespace-nowrap"}
        >
          <tr className={"border"}>
            <th className={"text-center "}>SN</th>
            <th className={"text-center "}>Subject</th>
            <th className={"text-center "}>Date</th>
            <th className={"text-center "}>Duration</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(details?.details) &&
            details?.details
              ?.sort((a: any, b: any) => {
                let val1: any = new Date(a?.date);
                let val2: any = new Date(b?.date);
                return val1 - val2;
              })
              .map((e, key) => {
                const diff = moment(e?.date + " " + e?.end_time).diff(
                  e?.date + " " + e?.start_time,
                  "hour"
                );
                return (
                  <tr className={""} key={key}>
                    <td className={"text-center"}>{key + 1}.</td>
                    <td className={"max-w-[150px]"}>
                      {subjectOptionsObject[e?.subject_id]?.name || "-"}
                    </td>
                    <td className={"text-center"}>
                      <span>
                        {e?.date}
                        {"  "}
                        {moment(e?.date + " " + e?.start_time)?.format(
                          "hh:mm A"
                        )}
                      </span>
                    </td>{" "}
                    <td className={"text-center"}>
                      {Math.abs(diff)}
                      {diff > 1 ? " hours" : " hour"}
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
