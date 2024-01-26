import React, { useContext } from "react";
import { AppContext } from "context";

import { StudentResultInterface, ReportCardInterface } from "../interfaces";

import "./styles.css";

function MarksheetComponent({
  result,
  details,
}: {
  details: Partial<ReportCardInterface>;
  result: StudentResultInterface | any | undefined;
}) {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  let count = 0;
  return (
    <div
      className={"rounded-sm"}
      style={{
        borderStyle: "double",
        borderWidth: "5px",
        borderColor: "black",
        fontSize: "14px",
        color: "black",
      }}
    >
      <div className={"relative flex items-center justify-center mt-2 mb-5"}>
        <img
          alt={"school"}
          className={"absolute top-0 left-8 w-[80px] h-[80px] object-cover"}
          src={profileDetails?.tenant?.logo}
        />
        <div className={"flex flex-col items-center"}>
          <span className={"text-[28px]"} style={{ fontWeight: 800 }}>
            {profileDetails?.tenant?.name}
          </span>
          <span className={"text-[18px] font-medium"}>
            {profileDetails?.tenant?.address}
          </span>
        </div>
      </div>
      <div className={"flex flex-col gap-5 px-5"}>
        <div className={"flex flex-col uppercase text-center"}>
          <b className={" text-[18px]"}>
            {result?.exam_name} {result?.year}
          </b>
          <b className={"text-[16px]"}>Grade-sheet</b>
        </div>
        <div className={"uppercase marksheet__details_container"}>
          <div className={"marksheet__details_value_wrapper"}>
            <span>The following are the grade(S) obtained by:</span>
            <div className={"marksheet__details_value"}>
              {result?.full_name}
            </div>
          </div>
          <div className={"marksheet__details_value_wrapper"}>
            <span>date of birth:</span>
            <div className={"marksheet__details_value"}>
              {result?.dob_bs} B.S.
            </div>{" "}
            <div className={"marksheet__details_value"}>
              {result?.dob_ad} A.D.
            </div>
          </div>
          <div className={"marksheet__details_value_wrapper"}>
            <span>registration no </span>
            <div className={"marksheet__details_value"}>
              {result?.registration_no}
            </div>
            <span>Symbol No.</span>
            <div className={"marksheet__details_value"}>
              {result?.symbol_no || "-"}
            </div>
            <span>Grade:</span>
            <div className={"marksheet__details_value"}>
              {result?.roman_name || "-"}
            </div>
          </div>
          <div className={"marksheet__details_value_wrapper"}>
            <span>
              in the {result?.exam_name} conducted by school/campus in{" "}
              <span className={"border-b-2  border-gray-500  border-dashed"}>
                {result?.year} B.S.
              </span>{" "}
              are given below.
            </span>
          </div>
        </div>
        <table className={"marksheet__table"}>
          <thead>
            <tr>
              <th style={{ width: "8%" }}>SN</th>
              <th style={{ width: "38%" }}>Subjects</th>
              <th style={{ width: "12%" }}>Credit Hour</th>
              <th style={{ width: "12%" }}>Grade Point</th>
              <th style={{ width: "12%" }}>Grade</th>
              <th style={{ width: "12%" }}>Final Grade</th>
              <th style={{ width: "12%" }}>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {result?.result?.map((e, key) => {
              const havePR = !!(e?.credit_hours?.pr || e?.pass_marks?.pr);
              const haveTH = !!(e?.credit_hours?.th || e?.pass_marks?.th);
              return (
                <>
                  {haveTH && (
                    <tr key={key + "th"}>
                      <td>{++count}</td>
                      <td style={{ textAlign: "left", paddingLeft: 10 }}>
                        {e?.subject_name || "-"} (TH)
                      </td>
                      <td>{e?.credit_hours?.th || "-"}</td>
                      <td>{e?.grade_points?.th || "-"}</td>
                      <td>{e?.obtained_grades?.th || "-"}</td>
                      <td>{e?.grade || "-"}</td>
                      <td></td>
                    </tr>
                  )}
                  {havePR && (
                    <tr key={key + "pr"}>
                      <td>{++count}</td>
                      <td style={{ textAlign: "left", paddingLeft: 10 }}>
                        {e?.subject_name || "-"} (PR)
                      </td>
                      <td>{e?.credit_hours?.pr || "-"}</td>
                      <td>{e?.grade_points?.pr || "-"}</td>
                      <td>{e?.obtained_grades?.pr || "-"}</td>
                      {!haveTH ? <td>{e?.grade || "-"}</td> : <td></td>}
                      <td></td>
                    </tr>
                  )}
                </>
              );
            })}
            <tr>
              <th></th>
              <th style={{ textAlign: "right" }}></th>
              <th></th>
              {/* <th></th> */}
              <th colSpan={4}>Grade Point Average(GPA): {result?.gpa}</th>
            </tr>
          </tbody>
        </table>
        <div className={"flex flex-col items-start gap-8 mt-5 uppercase"}>
          <div className={"flex flex-col text-center"}>
            <b>Prepared By:</b>
          </div>
          <div className={"flex w-full items-start justify-between"}>
            <div
              className={
                "flex flex-col text-center  border-gray-500 border-t-2 border-dashed"
              }
            >
              <b>Checked By</b>
              <b>(class teacher)</b>
            </div>
            <div
              className={
                "flex flex-col text-center border-gray-500 border-t-2 border-dashed"
              }
            >
              <b>Head Master/Campus Chief</b>
            </div>
          </div>
        </div>
        <div className={"flex items-start"}>
          <div className={"marksheet__details_value_wrapper"}>
            Date of Issue: {details?.issue_date}
          </div>
        </div>
      </div>
      <div className={" border-t-2 border-black mt-2 py-4 px-5 "}>
        <div className={"flex flex-col gap-2 "}>
          <div className={"font-bold uppercase"}>
            Note: One credit hour equals 32 working Hours.
          </div>
          <div className={"grid grid-cols-2 font-bold"}>
            <div>TH= THEORY</div>
            <div className={""}>PR= PRACTICAL</div>
            <div className={""}>ABS= ABSENT</div>
            <div className={""}>W= WITHHELD</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MarksheetComponent;
