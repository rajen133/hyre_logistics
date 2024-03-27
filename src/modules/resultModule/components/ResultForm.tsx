import React, { useContext, useEffect, useMemo } from "react";
import { useFormikContext } from "formik";

import { MyCheckInput, MySelectField, MyTextField } from "components";
import { decodeGradeExamOptionsHandler, getFullNameHandler } from "utils";
import { ResultsInterface, SelectOptionInterface } from "interfaces";
import { GradeGroupForm } from "contents";
import { OptionContext } from "context";

import { ResultDataContext } from "../context";
import { ResultFormikValue } from "../helpers";
import { ResultFormikInterface } from "../interfaces";
import "./styles.css";
import { useOptionHook } from "hooks";

function ResultForm() {
  const { values, setFieldValue } = useFormikContext<ResultFormikInterface>();
  const {
    handlers: { getDetailsHandler },
    students,
    lists,
    examRoutine,
  } = useContext(ResultDataContext);
  const {
    optionObjects: { subjectOptionsObject, examOptionsObject },
  } = useContext(OptionContext);

  const subjectOptions: SelectOptionInterface[] = examRoutine?.details
    ?.sort((a, b) => {
      let aSubPriority = subjectOptionsObject[a?.subject_id]?.priority;
      let bSubPriority = subjectOptionsObject[b?.subject_id]?.priority;
      return aSubPriority - bSubPriority;
    })
    .map((e) => {
      return {
        value: e?.subject_id,
        label: subjectOptionsObject[e?.subject_id]?.name || "-",
      };
    });
  useEffect(() => {
    (async () => {
      if (
        (values?.shouldHaveStreamID && !values?.stream_id) ||
        (values?.shouldHaveLevelID && !values?.level_id)
      ) {
        return;
      }
      if (
        values?.grade_id &&
        values?.section_id &&
        values?.year_id &&
        values?.exam_id
      ) {
        const query = {
          grade_id: values?.grade_id,
          section_id: values?.section_id,
          year_id: values?.year_id,
          exam_id: values?.exam_id,
        };
        await getDetailsHandler(query);
      }
    })();
  }, [
    values?.grade_id,
    values?.year_id,
    values?.section_id,
    values?.exam_id,
    values?.stream_id,
    values?.level_id,
  ]);
  useEffect(() => {
    setFieldValue(
      "marks",
      students?.map((e) => {
        if (lists?.[e?.id]) {
          return ResultFormikValue?.marksValues(lists?.[e?.id]);
        } else {
          return ResultFormikValue?.marksValues({
            student_id: e?.id,
          });
        }
      }),
    );
  }, [students, lists]);
  useEffect(() => {
    let newMarks: Partial<ResultsInterface[]> = [...values?.marks];
    newMarks = newMarks?.map((e) => {
      values?.subject_id?.find((i) => {
        const isAlreadyIncluded = e?.subjects?.some((s) => s?.subject_id === i);
        if (!isAlreadyIncluded) {
          e?.subjects?.push({
            subject_id: i,
          });
        }
      });
      return e;
    });
    setFieldValue("marks", newMarks);
  }, [values?.subject_id]);
  const { gradeExamOptions } = useOptionHook({
    year_id: values?.year_id,
    grade_id: values?.grade_id,
    fetchGradeExam: true,
  });

  const getSubjectFullMarks = (subjectId: string) => {
    const subjectExamDetails = examRoutine?.details?.find(
      (e) => e?.subject_id === subjectId,
    );
    const havePr = !!subjectExamDetails?.full_marks?.pr;
    const haveTh = !!subjectExamDetails?.full_marks?.th;
    return {
      prFullMarks: subjectExamDetails?.full_marks?.pr,
      thFullMarks: subjectExamDetails?.full_marks?.th,
      havePr,
      haveTh,
    };
  };
  const tempMarks = useMemo(() => [...values?.marks], [values?.marks]);
  const showLists =
    values?.grade_id &&
    values?.year_id &&
    values?.exam_id &&
    values?.marks?.length > 0 &&
    subjectOptions?.length > 0;
  const showNoExamMessage =
    values?.year_id && values?.exam_id && !subjectOptions?.length;
  return (
    <>
      <div className={"grid grid-cols-4 gap-2 items-start"}>
        <GradeGroupForm showLabel inputSize={"sm"} />
        <MySelectField
          inputSize={"sm"}
          isRequired
          option={{
            selectOptions: decodeGradeExamOptionsHandler(
              gradeExamOptions,
              examOptionsObject,
              true,
            ),
          }}
          disabled={!values?.year_id || !values?.grade_id}
          label={"Exam"}
          name={"exam_id"}
        />
        <MySelectField
          inputSize={"sm"}
          option={{
            selectOptions: subjectOptions,
          }}
          label={"Subjects"}
          name={"subject_id"}
          disabled={!values?.exam_id}
        />
      </div>
      <div className={"flex items-center gap-5 col-span-2 "}>
        <span className={"input_label text-[14px]"}>Marks Category</span>
        <MyCheckInput name={"haveTheoryMarks"} inputSize={"md"} label={"TH"} />
        <MyCheckInput
          name={"havePracticalMarks"}
          inputSize={"md"}
          label={"PR"}
        />
      </div>
      {showLists && (
        <div className={"w-full overflow-y-scroll"}>
          <table
            className={
              "studentAttendance table text-[14px] rounded-md  table-auto overflow-x-scroll w-full"
            }
          >
            <tr>
              <th rowSpan={2} className={"w-[100px]"}>
                Roll No.
              </th>
              <th rowSpan={2} className={"w-[30%]"}>
                Student Name
              </th>
              <th className={"w-[100px]"} rowSpan={2}>
                Symbol Number
              </th>
              <>
                {values?.subject_id?.map((e, key) => {
                  const { havePr, haveTh } = getSubjectFullMarks(e);

                  const colSpan =
                    values?.haveTheoryMarks &&
                    havePr &&
                    haveTh &&
                    values?.havePracticalMarks
                      ? 2
                      : 1;
                  return (
                    <th
                      style={{ textAlign: "center" }}
                      colSpan={colSpan}
                      key={key + subjectOptionsObject[e]?.id + e}
                    >
                      {subjectOptionsObject[e]?.name}
                    </th>
                  );
                })}
              </>
            </tr>
            {values?.subject_id?.length > 0 && (
              <tr>
                <>
                  {values?.subject_id?.map((e, key) => {
                    return (
                      <>
                        {values?.haveTheoryMarks ? (
                          <th
                            style={{ textAlign: "center", width: "80px" }}
                            key={key + e + "th"}
                          >
                            TH
                          </th>
                        ) : (
                          <></>
                        )}
                        {values?.havePracticalMarks ? (
                          <th
                            style={{ textAlign: "center", width: "80px" }}
                            key={key + e + "pr"}
                          >
                            PR
                          </th>
                        ) : (
                          <></>
                        )}
                        {!values?.haveTheoryMarks &&
                        !values?.havePracticalMarks ? (
                          <td key={key + e + "empty"}></td>
                        ) : (
                          <></>
                        )}
                      </>
                    );
                  })}
                </>
              </tr>
            )}

            <tbody>
              {tempMarks?.map((e, key) => {
                return (
                  <ResultRowComponent
                    getSubjectFullMarks={getSubjectFullMarks}
                    key={key}
                    index={key}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {showNoExamMessage && (
        <div className={"text-center text-[14px] text-gray-300"}>
          Grade exam not found
        </div>
      )}
    </>
  );
}
const ResultRowComponent = ({
  index,
  getSubjectFullMarks,
}: {
  index: number;
  getSubjectFullMarks(id: string): {
    prFullMarks: any;
    thFullMarks: any;
    havePr: boolean;
    haveTh: boolean;
  };
}) => {
  const { values } = useFormikContext<ResultFormikInterface>();
  const { students } = useContext(ResultDataContext);
  const studentDetails = students?.find(
    (e) => e?.id == values?.marks[index]?.student_id,
  );
  const selectedSubjects = useMemo(
    () => [...values?.subject_id],
    [values?.subject_id],
  );
  return (
    <tr>
      <td>{studentDetails?.roll_no || "-"}</td>
      <td>{getFullNameHandler(studentDetails)}</td>
      <td>{studentDetails?.symbol_no || "-"}</td>
      {selectedSubjects?.map((e, subjectIndex) => {
        const { prFullMarks, thFullMarks, havePr, haveTh } =
          getSubjectFullMarks(e);
        return (
          <>
            {values?.haveTheoryMarks ? (
              <td key={e + studentDetails?.id + subjectIndex + "th"}>
                <div
                  style={{
                    width: "80px",
                  }}
                >
                  <MyTextField
                    disabled={!haveTh}
                    type={"number"}
                    maxNumber={thFullMarks}
                    inputSize={"sm"}
                    placeholder={"00.00"}
                    name={`marks.${index}.subjects.${subjectIndex}.obtained_marks.th`}
                  />
                </div>
              </td>
            ) : (
              <></>
            )}
            {values?.havePracticalMarks ? (
              <td key={e + studentDetails?.id + subjectIndex + "pr"}>
                <div
                  style={{
                    width: "80px",
                  }}
                >
                  <MyTextField
                    type={"number"}
                    disabled={!havePr}
                    maxNumber={prFullMarks}
                    inputSize={"sm"}
                    placeholder={"00.00"}
                    name={`marks.${index}.subjects.${subjectIndex}.obtained_marks.pr`}
                  />
                </div>
              </td>
            ) : (
              <></>
            )}
            {!values?.haveTheoryMarks && !values?.havePracticalMarks ? (
              <td key={e + studentDetails?.id + subjectIndex + "empty"}></td>
            ) : (
              <></>
            )}
          </>
        );
      })}
    </tr>
  );
};

export default ResultForm;
