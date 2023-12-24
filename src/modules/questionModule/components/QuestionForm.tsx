import React, { useContext } from "react";
import { OptionContext } from "context";
import {
  MyButton,
  MyCheckInput,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
  MyUploadFile,
} from "components";
import {
  decodeGradeOptionsHandler,
  decodeGradeSubjectOptionsHandler,
  decodeQuestionCategoryOptionsHandler,
  decodeYearOptionsHandler,
} from "utils";
import { FieldArray, useFormikContext } from "formik";
import { useOptionHook } from "hooks";
import {
  IconTypeEnum,
  QuestionTextTypeEnum,
  QuestionTypeEnum,
  YearTypeEnum,
} from "interfaces";
import { QuestionFormikInterface } from "../interface";
import { QuestionFormikValue } from "../helpers";

function QuestionForm() {
  const { values, setFieldValue, errors } =
    useFormikContext<QuestionFormikInterface>();
  const {
    options: { gradeOptions, yearOptions, questionCategoryOptions },
    optionObjects: { subjectOptionsObject },
  } = useContext(OptionContext);

  const { gradeSubjectOptions } = useOptionHook({
    yearID: values?.year_id,
    gradeID: values?.grade_id,
    fetchGradeSubject: true,
  });

  return (
    <>
      <div className={"grid grid-cols-3 gap-4 items-start"}>
        <MySelectField
          isRequired
          option={{
            selectOptions: decodeYearOptionsHandler(
              yearOptions,
              YearTypeEnum.ACADEMIC
            ),
            callbackHandler(value) {
              setFieldValue("subject_id", "");
            },
          }}
          label={"Year"}
          name={"year_id"}
        />
        <MySelectField
          isRequired
          option={{
            selectOptions: decodeGradeOptionsHandler(gradeOptions),
            callbackHandler(value) {
              setFieldValue("subject_id", "");
            },
          }}
          label={"Grade"}
          name={"grade_id"}
        />
        <MySelectField
          isRequired
          option={{
            selectOptions: decodeGradeSubjectOptionsHandler(
              gradeSubjectOptions,
              subjectOptionsObject
            ),
          }}
          label={"Subject"}
          name={"subject_id"}
          disabled={!values?.grade_id || !values?.year_id}
        />
      </div>
      <div className={"flex flex-col gap-2"}>
        <div className={"grid grid-cols-3 gap-4 items-start"}>
          <div className={"flex flex-col gap-2"}>
            <div className={"input_label"}>Question Type</div>
            <div className={"flex items-center gap-10"}>
              <MyCheckInput
                iconType={IconTypeEnum.CHECK}
                valueMustCheck
                name={"question_type"}
                defaultValue={QuestionTypeEnum.SUBJECTIVE}
                label={"Subjective"}
              />
              <MyCheckInput
                iconType={IconTypeEnum.CHECK}
                valueMustCheck
                name={"question_type"}
                label={"Objective"}
                defaultValue={QuestionTypeEnum.OBJECTIVE}
              />
            </div>
          </div>
          <MySelectField
            isRequired
            option={{
              selectOptions: decodeQuestionCategoryOptionsHandler(
                questionCategoryOptions
              ),
            }}
            label={"Question Category"}
            name={"question_category_id"}
          />
          <div className={"flex flex-col gap-2"}>
            <div className={"input_label"}>Type</div>
            <div className={"flex items-center gap-10"}>
              <MyCheckInput
                name={"type"}
                defaultValue={QuestionTextTypeEnum.TEXT}
                label={"Text"}
                iconType={IconTypeEnum.CHECK}
                valueMustCheck
              />
              <MyCheckInput
                iconType={IconTypeEnum.CHECK}
                valueMustCheck
                name={"type"}
                label={"Image"}
                defaultValue={QuestionTextTypeEnum.IMAGE}
              />
            </div>
          </div>
        </div>
        <div className={"grid grid-cols-3 gap-4 items-start"}>
          {values?.type === QuestionTextTypeEnum.IMAGE ? (
            <MyUploadFile
              documentType={"document"}
              label={"Question"}
              isRequired
              name={"question_image"}
            />
          ) : (
            <MyTextField
              name={"question"}
              label={"Question"}
              isRequired
              placeholder={"Enter question"}
            />
          )}
          <MyTextField
            isRequired
            name={"marks"}
            type={"number"}
            label={"Marks"}
            placeholder={"Enter marks"}
          />
          <MyTextField
            isRequired
            name={"unit"}
            type={"number"}
            label={"Unit"}
            placeholder={"Enter unit"}
          />
        </div>
      </div>
      <div>
        {values?.question_type === QuestionTypeEnum.SUBJECTIVE ? (
          <div className={"grid grid-cols-3 gap-4"}>
            <div className={"col-span-2"}>
              <MyTextAreaInput
                label={"Answer"}
                isRequired
                name={"answer"}
                placeholder={"Write your answer."}
              />
            </div>
          </div>
        ) : (
          <>
            <FieldArray
              name={"answers"}
              render={({ insert, remove, push }) => {
                return (
                  <div className={"flex flex-col gap-4"}>
                    <span className={"font-bold text-[18px]"}>Answers</span>
                    {Array.isArray(values?.answers) && (
                      <div className={"flex flex-col gap-2"}>
                        {values?.answers?.map((e, key) => {
                          return (
                            <div
                              key={key}
                              className={"grid grid-cols-3 gap-4 items-center"}
                            >
                              {e?.type === QuestionTextTypeEnum.TEXT ? (
                                <MyTextField
                                  placeholder={`Enter option ${key + 1}`}
                                  name={`answers.${key}.answer`}
                                />
                              ) : (
                                <MyUploadFile
                                  documentType={"document"}
                                  name={`answers.${key}.answer_image`}
                                  placeholder={"Upload image"}
                                />
                              )}
                              <div
                                className={"flex items-center justify-around"}
                              >
                                <div className={"flex items-center gap-2"}>
                                  <MyCheckInput
                                    iconType={IconTypeEnum.CHECK}
                                    valueMustCheck
                                    name={`answers.${key}.type`}
                                    defaultValue={QuestionTextTypeEnum.TEXT}
                                    label={"Text"}
                                  />
                                  <MyCheckInput
                                    iconType={IconTypeEnum.CHECK}
                                    valueMustCheck
                                    name={`answers.${key}.type`}
                                    label={"Image"}
                                    defaultValue={QuestionTextTypeEnum.IMAGE}
                                  />
                                </div>
                                <MyCheckInput
                                  valueMustCheck
                                  name={`correct_answer`}
                                  defaultValue={key}
                                  label={"Correct Answer"}
                                />
                              </div>

                              <div
                                className={
                                  "flex items-center justify-center gap-2"
                                }
                              >
                                <MyButton
                                  size={"md"}
                                  isOutline
                                  colorType={"primary"}
                                  iconType={IconTypeEnum.ADD}
                                  onClick={() =>
                                    insert(
                                      key + 1,
                                      QuestionFormikValue.answers({
                                        answer: "",
                                        type: QuestionTextTypeEnum.TEXT,
                                        answer_image: "",
                                      })
                                    )
                                  }
                                />
                                <MyButton
                                  size={"md"}
                                  isOutline
                                  colorType={"danger"}
                                  iconType={IconTypeEnum.DELETE}
                                  onClick={() => remove(key)}
                                />
                              </div>
                            </div>
                          );
                        })}
                        {values?.answers?.length < 1 && (
                          <div>
                            <MyButton
                              onClick={() =>
                                push(
                                  QuestionFormikValue.answers({
                                    answer: "",
                                    type: QuestionTextTypeEnum.TEXT,
                                    answer_image: "",
                                  })
                                )
                              }
                              iconType={IconTypeEnum.ADD}
                              isOutline
                              size={"md"}
                              name={"Add Options"}
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              }}
            />
            {values?.answers?.length < 1 && (
              <div className={"text-red-500 text-[14px] mt-2"}>
                * At least one options should be included
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}

export default QuestionForm;
