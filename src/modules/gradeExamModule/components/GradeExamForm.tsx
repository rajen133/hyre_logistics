import React, { useContext, useEffect } from "react";
import { AppContext, OptionContext } from "context";
import { useFormikContext } from "formik";
import { GradeExamInterface } from "interfaces";
import { Api } from "services";
import ApiUrl from "utils/apiUrl";
import { MyCheckInput, MySelectField, MyTextField } from "components";
import { AD_BSForm, GradeGroupForm } from "contents";

import { decodeExamOptionsHandler } from "utils";
import "./styles.css";
import moment from "moment";
import { GradeExamFormikValue } from "../helpers";

function GradeExamForm({ isEdit }) {
  const { getApi } = Api();
  const {
    optionObjects: { subjectOptionsObject },
    options: { examOptions },
  } = useContext(OptionContext);
  const {
    handlers: { setLoadingState, setErrorState },
  } = useContext(AppContext);
  const { values, setFieldValue } = useFormikContext<GradeExamInterface>();
  useEffect(() => {
    (async () => {
      if (values?.grade_id && values?.year_id && values?.exam_id && !isEdit) {
        try {
          setLoadingState(true);
          await setFieldValue("details", []);
          if (
            (values?.shouldHaveStreamID && !values?.stream_id) ||
            (values?.shouldHaveLevelID && !values?.level_id)
          ) {
            return;
          }
          let query = {
            exam_id: values?.exam_id,
            grade_id: values?.grade_id,
            year_id: values?.year_id,
            level_id: values?.level_id,
            stream_id: values?.stream_id,
          };
          let examRes = await getApi(ApiUrl.gradeExam.get_gradeExam, query);
          if (examRes?.data?.length > 0) {
            const values = GradeExamFormikValue?.initialValues(
              examRes?.data?.[0]
            );
            await setFieldValue("details", values?.details, true);
          } else {
            const res = await getApi(
              ApiUrl.grade.get_subjectsByGradeAndYear(
                values?.grade_id,
                values?.year_id
              )
            );
            let data = res?.data;
            data = data?.map((e) => {
              const creditHour =
                typeof e?.credit_hour === "string"
                  ? JSON.parse(e?.credit_hour)
                  : e?.credit_hour;
              const fullMarks =
                typeof e?.full_marks === "string"
                  ? JSON.parse(e?.full_marks)
                  : e?.full_marks;
              const passMarks =
                typeof e?.pass_marks === "string"
                  ? JSON.parse(e?.pass_marks)
                  : e?.pass_marks;
              return {
                ...e,
                credit_hour: {
                  th_credit_hour: creditHour?.th,
                  pr_credit_hour: creditHour?.pr,
                },
                full_marks: {
                  th_full_marks: fullMarks?.th,
                  pr_full_marks: fullMarks?.pr,
                },
                pass_marks: {
                  th_pass_marks: passMarks?.th,
                  pr_pass_marks: passMarks?.pr,
                },
              };
            });
            await setFieldValue("details", data, true);
          }
        } catch (err) {
          setErrorState(true, err?.message);
        } finally {
          setLoadingState(false);
        }
      }
    })();
  }, [
    values?.grade_id,
    values?.year_id,
    values?.exam_id,
    values?.stream_id,
    values?.level_id,
    isEdit,
  ]);
  const onTimeChanged = (value, isEndTime) => {
    values?.details?.forEach((e, key) => {
      if (values?.isSameTime && !isEndTime) {
        setFieldValue(`details.${key}.start_time`, value, false);
      }
      if (values?.isSameTime && isEndTime) {
        setFieldValue(`details.${key}.end_time`, value, false);
      }
    });
  };
  const onDateChanged = (value, index) => {
    values?.details?.forEach((e, key) => {
      const diff = key - index;
      const newDate =
        diff > 0
          ? moment(value).add(diff, "day")
          : moment(value).subtract(Math.abs(diff), "day");
      if (!e?.date) {
        setFieldValue(
          `details.${key}.date`,
          newDate?.format("YYYY-MM-DD"),
          false
        );
      }
    });
  };
  const isUpdateSubject = values?.isUpdateSubject;
  const isNoSubject =
    values?.grade_id &&
    values?.year_id &&
    values?.details?.length < 1 &&
    values?.exam_id;
  return (
    <div className={"flex flex-col gap-5 "}>
      <div className={"grid items-start grid-cols-4 gap-2"}>
        <GradeGroupForm showLabel />
        <MySelectField
          isRequired
          option={{
            selectOptions: decodeExamOptionsHandler(examOptions),
          }}
          label={"Exam"}
          name={"exam_id"}
        />
      </div>
      {isNoSubject && (
        <div className={"text-center text-gray-200 text-[17px] mt-10"}>
          No subjects found
        </div>
      )}
      {values?.grade_id &&
        values?.year_id &&
        values?.details?.length > 0 &&
        values?.exam_id && (
          <>
            <div className={"flex items-center gap-5 justify-end"}>
              <MyCheckInput
                name={"isUpdateSubject"}
                inputSize={"md"}
                label={"Update Subject Details"}
              />
              <MyCheckInput
                name={"isSameTime"}
                inputSize={"md"}
                label={"Same Start and End Time of all Subjects"}
              />
            </div>
            <table
              className={
                "grade_exam_table table rounded-full text-left  text-[14px] rounded-md  table-auto overflow-x-scroll"
              }
            >
              <thead className={"select-none bg-gray-50  whitespace-nowrap"}>
                <tr className={"border"}>
                  <th rowSpan={2} className={" "}>
                    Subjects
                  </th>
                  {isUpdateSubject ? (
                    <>
                      <th rowSpan={2} className={"text-center "}></th>
                      <th rowSpan={2} className={"text-center "}>
                        Code
                        <span className={"text-red-500 text-[12px]"}>*</span>
                      </th>{" "}
                      <th rowSpan={2} className={"text-center "}>
                        Credit Hours{" "}
                        <span className={"text-red-500 text-[12px]"}>*</span>
                      </th>
                      <th rowSpan={2} className={"text-center "}>
                        Full Marks{" "}
                        <span className={"text-red-500 text-[12px]"}>*</span>
                      </th>
                      <th rowSpan={2} className={"text-center "}>
                        Pass Marks{" "}
                        <span className={"text-red-500 text-[12px]"}>*</span>
                      </th>
                    </>
                  ) : (
                    <></>
                  )}
                  <th rowSpan={2} className={"text-center "}>
                    Date
                    <span className={"text-red-500 text-[12px]"}>*</span>
                  </th>
                  <th colSpan={2} className={"text-center "}>
                    Time
                  </th>
                </tr>
                <tr className={"border"}>
                  <th>
                    Start <span className={"text-red-500 text-[12px]"}>*</span>
                  </th>
                  <th>
                    End <span className={"text-red-500 text-[12px]"}>*</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {values?.details?.map((e, key) => {
                  return (
                    <>
                      <tr className={""} key={key + "a"}>
                        <td rowSpan={2}>
                          <div>{subjectOptionsObject[e?.subject_id]?.name}</div>
                        </td>
                        {isUpdateSubject ? (
                          <>
                            <td>TH</td>
                            <td className={"w-[10%]"}>
                              <div
                                className={"flex items-center justify-center"}
                              >
                                <div className={"w-[80px]"}>
                                  <MyTextField
                                    inputSize={"sm"}
                                    name={`details.${key}.code.th`}
                                    placeholder={"Subject Code"}
                                  />
                                </div>
                              </div>
                            </td>
                            <td className={"w-[10%]"}>
                              <div
                                className={"flex items-center justify-center"}
                              >
                                <div className={"w-[80px]"}>
                                  <MyTextField
                                    type={"number"}
                                    inputSize={"sm"}
                                    name={`details.${key}.credit_hour.th_credit_hour`}
                                    placeholder={"TH"}
                                  />
                                </div>
                              </div>
                            </td>
                            <td>
                              <div
                                className={"flex items-center justify-center"}
                              >
                                <div className={"w-[80px]"}>
                                  <MyTextField
                                    inputSize={"sm"}
                                    type={"number"}
                                    name={`details.${key}.full_marks.th_full_marks`}
                                    placeholder={"FM"}
                                  />
                                </div>
                              </div>
                            </td>
                            <td>
                              <div
                                className={"flex items-center justify-center"}
                              >
                                <div className={"w-[80px]"}>
                                  <MyTextField
                                    inputSize={"sm"}
                                    type={"number"}
                                    name={`details.${key}.pass_marks.th_pass_marks`}
                                    placeholder={"PM"}
                                  />
                                </div>
                              </div>
                            </td>
                          </>
                        ) : (
                          <></>
                        )}
                        <td rowSpan={2}>
                          <div className={"flex justify-center "}>
                            <div className={"w-[300px]"}>
                              <AD_BSForm
                                changeCB={(value) => onDateChanged(value, key)}
                                inputSize={"sm"}
                                name={`details.${key}.date`}
                              />
                            </div>
                          </div>
                        </td>
                        <td rowSpan={2}>
                          <div className={"flex justify-center "}>
                            <div className={"w-[120px]"}>
                              <MyTextField
                                onChangeCallbackHandler={(value) =>
                                  onTimeChanged(value, false)
                                }
                                inputSize={"sm"}
                                name={`details.${key}.start_time`}
                                type={"time"}
                              />
                            </div>
                          </div>
                        </td>
                        <td rowSpan={2}>
                          {" "}
                          <div className={"flex justify-center "}>
                            <div className={"w-[120px]"}>
                              <MyTextField
                                onChangeCallbackHandler={(value) =>
                                  onTimeChanged(value, true)
                                }
                                inputSize={"sm"}
                                name={`details.${key}.end_time`}
                                type={"time"}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr className={""} key={key + 1}>
                        {isUpdateSubject ? (
                          <>
                            <td>PR</td>
                            <td className={"w-[10%]"}>
                              <div
                                className={"flex items-center justify-center"}
                              >
                                <div className={"w-[80px]"}>
                                  <MyTextField
                                    inputSize={"sm"}
                                    name={`details.${key}.code.pr`}
                                    placeholder={"Subject Code"}
                                  />
                                </div>
                              </div>
                            </td>
                            <td>
                              <div
                                className={"flex items-center justify-center"}
                              >
                                <div className={"w-[80px]"}>
                                  <MyTextField
                                    type={"number"}
                                    inputSize={"sm"}
                                    name={`details.${key}.credit_hour.pr_credit_hour`}
                                    placeholder={"PR"}
                                  />
                                </div>
                              </div>
                            </td>
                            <td>
                              <div
                                className={"flex items-center justify-center"}
                              >
                                <div className={"w-[80px]"}>
                                  <MyTextField
                                    inputSize={"sm"}
                                    type={"number"}
                                    name={`details.${key}.full_marks.pr_full_marks`}
                                    placeholder={"FM"}
                                  />
                                </div>
                              </div>
                            </td>
                            <td>
                              <div
                                className={"flex items-center justify-center"}
                              >
                                <div className={"w-[80px]"}>
                                  <MyTextField
                                    inputSize={"sm"}
                                    type={"number"}
                                    name={`details.${key}.pass_marks.pr_pass_marks`}
                                    placeholder={"PM"}
                                  />
                                </div>
                              </div>
                            </td>
                          </>
                        ) : (
                          <></>
                        )}
                      </tr>
                    </>
                  );
                })}
              </tbody>
            </table>
          </>
        )}
    </div>
  );
}

export default GradeExamForm;
