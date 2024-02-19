import React, { useContext, useEffect } from "react";

import moment from "moment";
import { useFormikContext } from "formik";

import { Api } from "services";
import { useOptionHook } from "hooks";
import { AppContext, OptionContext } from "context";
import { AD_BSForm, GradeGroupForm } from "contents";
import { apiUrl, decodeExamOptionsHandler } from "utils";
import { GradeExamInterface, MarkCategoryEnum } from "interfaces";
import { MyCheckInput, MySelectField, MyTextField } from "components";

import { GradeExamFormikValue } from "../helpers";
import "./styles.css";

function GradeExamForm({ isEdit }) {
  const { getApi } = Api();
  const {
    optionObjects: { subjectOptionsObject },
    options: { examOptions },
  } = useContext(OptionContext);
  const {
    state: { profileDetails },
    handlers: { setLoadingState, setErrorState },
  } = useContext(AppContext);

  const { values, setFieldValue } = useFormikContext<GradeExamInterface>();
  const { getGradeSubjectsByYear } = useOptionHook();
  const setExamDetailsHandler = async () => {
    try {
      if (!values?.grade_id || !values?.year_id || !values?.exam_id || isEdit)
        return;
      await setFieldValue("details", []);
      if (
        (values?.shouldHaveStreamID && !values?.stream_id) ||
        (values?.shouldHaveLevelID && !values?.level_id)
      ) {
        return;
      }
      setLoadingState(true);

      let examRes = await getApi(apiUrl.gradeExam.get_gradeExam, {
        ...GradeExamFormikValue.initialValues(values),
      });
      if (examRes?.data?.length > 0) {
        const values = GradeExamFormikValue?.initialValues(examRes?.data?.[0]);
        await setFieldValue("details", values?.details, true);
      } else {
        const gradeSubjectOptions = await getGradeSubjectsByYear(
          values?.grade_id,
          values?.year_id,
          {
            level_id: values?.level_id,
            stream_id: values?.stream_id,
          }
        );
        await setFieldValue(
          "details",
          gradeSubjectOptions?.map((e) =>
            GradeExamFormikValue?.rowInitialValues({
              code: e?.code,
              date: "",
              credit_hour: e?.credit_hour,
              full_marks: e?.full_marks,
              pass_marks: e?.pass_marks,
              subject_id: e?.subject_id,
              end_time: "",
              start_time: "",
            })
          ),
          true
        );
      }
    } catch (err) {
      setErrorState(true, err?.message);
    } finally {
      setLoadingState(false);
    }
  };
  useEffect(() => {
    (async () => {
      await setExamDetailsHandler();
    })();
  }, [
    values?.grade_id,
    values?.year_id,
    values?.exam_id,
    values?.stream_id,
    values?.level_id,
    isEdit,
  ]);
  const onTimeChanged = async (value, isEndTime) => {
    values?.details?.forEach((e, key) => {
      if (values?.isSameTime && !isEndTime) {
        setFieldValue(`details.${key}.start_time`, value, false);
      }
      if (values?.isSameTime && isEndTime) {
        setFieldValue(`details.${key}.end_time`, value, false);
      }
    });
  };
  const onDateChanged = async (value, index) => {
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
  const haveTH = profileDetails?.preference?.marks_category?.includes(
    MarkCategoryEnum.THEORY
  );
  const havePR = profileDetails?.preference?.marks_category?.includes(
    MarkCategoryEnum.PRACTICAL
  );
  const haveCas = profileDetails?.preference?.marks_category?.includes(
    MarkCategoryEnum.CAS
  );
  const rowCount = [haveTH, havePR, haveCas]?.filter((e) => e)?.length;
  return (
    <div className={"flex flex-col gap-5 "}>
      <div className={"grid items-start grid-cols-5 gap-2"}>
        <GradeGroupForm inputSize={"sm"} showLabel section={{ hide: true }} />
        <MySelectField
          inputSize={"sm"}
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
                      <tr key={key + "a"}>
                        <td rowSpan={isUpdateSubject ? rowCount : 1}>
                          <div>{subjectOptionsObject[e?.subject_id]?.name}</div>
                        </td>
                        {isUpdateSubject && haveTH ? (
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
                                    name={`details.${key}.credit_hour.th`}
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
                                    name={`details.${key}.full_marks.th`}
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
                                    name={`details.${key}.pass_marks.th`}
                                    placeholder={"PM"}
                                  />
                                </div>
                              </div>
                            </td>
                          </>
                        ) : (
                          <></>
                        )}
                        <td rowSpan={isUpdateSubject ? rowCount : 1}>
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
                        <td rowSpan={isUpdateSubject ? rowCount : 1}>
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
                        <td rowSpan={isUpdateSubject ? rowCount : 1}>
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
                      {isUpdateSubject && havePR ? (
                        <tr className={""} key={key + "pr"}>
                          <td>PR</td>
                          <td className={"w-[10%]"}>
                            <div className={"flex items-center justify-center"}>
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
                            <div className={"flex items-center justify-center"}>
                              <div className={"w-[80px]"}>
                                <MyTextField
                                  type={"number"}
                                  inputSize={"sm"}
                                  name={`details.${key}.credit_hour.pr`}
                                  placeholder={"CH"}
                                />
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className={"flex items-center justify-center"}>
                              <div className={"w-[80px]"}>
                                <MyTextField
                                  inputSize={"sm"}
                                  type={"number"}
                                  name={`details.${key}.full_marks.pr`}
                                  placeholder={"FM"}
                                />
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className={"flex items-center justify-center"}>
                              <div className={"w-[80px]"}>
                                <MyTextField
                                  inputSize={"sm"}
                                  type={"number"}
                                  name={`details.${key}.pass_marks.pr`}
                                  placeholder={"PM"}
                                />
                              </div>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        <></>
                      )}
                      {isUpdateSubject && haveCas ? (
                        <tr className={""} key={key + "cas"}>
                          <td>CAS</td>
                          <td className={"w-[10%]"}>
                            <div className={"flex items-center justify-center"}>
                              <div className={"w-[80px]"}>
                                <MyTextField
                                  inputSize={"sm"}
                                  name={`details.${key}.code.cas`}
                                  placeholder={"Subject Code"}
                                />
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className={"flex items-center justify-center"}>
                              <div className={"w-[80px]"}>
                                <MyTextField
                                  type={"number"}
                                  inputSize={"sm"}
                                  name={`details.${key}.credit_hour.cas`}
                                  placeholder={"CH"}
                                />
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className={"flex items-center justify-center"}>
                              <div className={"w-[80px]"}>
                                <MyTextField
                                  inputSize={"sm"}
                                  type={"number"}
                                  name={`details.${key}.full_marks.cas`}
                                  placeholder={"FM"}
                                />
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className={"flex items-center justify-center"}>
                              <div className={"w-[80px]"}>
                                <MyTextField
                                  inputSize={"sm"}
                                  type={"number"}
                                  name={`details.${key}.pass_marks.cas`}
                                  placeholder={"PM"}
                                />
                              </div>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        <></>
                      )}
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
