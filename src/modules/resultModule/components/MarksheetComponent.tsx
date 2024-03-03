import React, { useContext } from "react";
import { AppContext } from "context";

import { ReportCardInterface, StudentResultInterface } from "../interfaces";

import "./styles.css";
import { useAuthorizationHook } from "hooks";
import { RoleTypeEnum } from "interfaces";

function MarksheetComponent({
  result,
  details,
  showSchoolDetails,
}: {
  details: Partial<ReportCardInterface>;
  result: StudentResultInterface;
  showSchoolDetails?: boolean;
}) {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { checkRoleType } = useAuthorizationHook();
  const isStudentType = checkRoleType(RoleTypeEnum.STUDENT);
  return (
    <div
      className={"rounded-sm relative overflow-hidden bg-opacity-5"}
      style={{
        borderStyle: "double",
        borderWidth: "5px",
        borderColor: "black",
        fontSize: "14px",
        color: "black",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "inherit",
        backgroundPosition: "center",
        backgroundSize: "contain",
        ...(isStudentType
          ? {
              backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' version='1.1' height='20px'  width='120px'><text x='45' y='15' fill='lightGray' font-size='6px'>Digital Copy</text></svg>")`,
            }
          : {}),
      }}
    >
      {showSchoolDetails ? (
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
      ) : (
        <div
          style={{
            height: "5.4cm",
          }}
        ></div>
      )}
      <div className={"flex flex-col gap-4 px-5"}>
        <div className={"flex flex-col uppercase text-center"}>
          <b className={" text-[18px]"}>
            {result?.exam_name} {result?.year}
          </b>
          <b className={"text-[16px]"}>Grade-sheet</b>
        </div>
        <div className={"uppercase marksheet__details_container"}>
          <div className={"marksheet__details_value_wrapper"}>
            <span>The grade(S) obtained by:</span>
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
            <span>in the {result?.exam_name} conducted in </span>
            <span className={"marksheet__details_value"}>
              {result?.year} B.S.
            </span>{" "}
            <span>are given below.</span>
          </div>
        </div>
        <table className={"marksheet__table"}>
          <thead>
            <tr>
              <th style={{ width: "11%" }}>code</th>
              <th style={{ width: "35%" }}>Subjects</th>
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
                      <td>{e?.subject?.code?.th || "-"}</td>
                      <td style={{ textAlign: "left", paddingLeft: 10 }}>
                        {e?.subject?.name || "-"} (TH)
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
                      <td>{e?.subject?.code?.pr || "-"}</td>
                      <td style={{ textAlign: "left", paddingLeft: 10 }}>
                        {e?.subject?.name || "-"} (PR)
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
              <th></th>
              <th colSpan={3}>Grade Point Average(GPA):</th>
              <th>{result?.gpa}</th>
              <th></th>
            </tr>
            <tr>
              <th style={{ textAlign: "left", paddingLeft: "5px" }} colSpan={7}>
                Extra Credit Subject
              </th>
            </tr>{" "}
            <tr>
              <th></th>
              <th style={{ textAlign: "left", paddingLeft: "5px" }}>
                Subject (TH)
              </th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
            </tr>
            <tr>
              <th></th>
              <th style={{ textAlign: "left", paddingLeft: "5px" }}>
                Subject (PR)
              </th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
            </tr>
          </tbody>
        </table>
        <div className={"flex flex-col items-start mt-5 uppercase"}>
          <div
            className={
              "flex flex-col text-center  border-gray-500 border-t-2 border-dashed"
            }
          >
            <b>Prepared By:</b>
          </div>
          <div className={"flex w-full items-start mt-7 justify-between"}>
            <div
              className={
                "flex flex-col text-center  border-gray-500 border-t-2 border-dashed"
              }
            >
              <b>Checked By</b>
              {/*<b>(class teacher)</b>*/}
            </div>
            <div
              className={
                "flex flex-col text-center border-gray-500 border-t-2 border-dashed"
              }
            >
              <b>Head Master/Campus Chief</b>
            </div>
          </div>
          <div className={"flex items-start"}>
            <div className={"marksheet__details_value_wrapper"}>
              Date of Issue: {details?.issue_date}
            </div>
          </div>
        </div>
      </div>
      <div
        className={
          " border-t-2 border-black mt-2 py-4 px-5 uppercase text-[12px]"
        }
      >
        <div className={"flex flex-col gap-2 "}>
          <div className={"font-bold "}>
            Note: One credit hour equals 32 working Hours.
          </div>
          <div className={"grid grid-cols-2 font-bold"}>
            <div className={"flex col-span-2"}>
              <span>Internal (IN): </span>
              <div className={"flex-1"}>
                This covers the participation, practicle/project works,
                community works, internship, Presentation terminal examination.
              </div>
            </div>
            <div className={"col-span-2"}>
              THEORY (TH): This Covers written examination
            </div>
            <div className={""}>ABS= ABSENT</div>
            <div className={""}>W= WITHHELD</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MarksheetComponent;
