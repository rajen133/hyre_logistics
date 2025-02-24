import React, { useContext, useEffect, useMemo, useState } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import { AppContext, OptionContext } from "context";

import { ReportDataContext } from "../context";
import {
  FilterComponent,
  MyTextField,
  TableComponent,
  UserTableProfile,
} from "components";
import { GradeGroupFormFieldInterface } from "interfaces";
import { GradeGroupFormik } from "utils";
import { useOptionHook } from "hooks";
import { ReportCardInterface } from "../interfaces";
import {
  generateStudentLedgerHandler,
  StudentResultRecordInterface,
} from "../helpers";

function RankPage() {
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    handlers: { generateReportCardHandler },
  } = useContext(ReportDataContext);
  const {
    optionObjects: { examOptionsObject },
  } = useContext(OptionContext);
  const [selectedGrade, setSelectedGrade] = useState<
    Partial<GradeGroupFormFieldInterface>
  >({
    year_id: "",
    grade_id: "",
    level_id: "",
    section_id: "",
    stream_id: "",
  });
  const [resultStudentNumber, setResultStudentNumber] = useState(20);
  const [examResults, setExamResults] = useState<
    Record<string, ReportCardInterface>
  >({});
  const [examContribution, setExamContribution] =
    useState<Record<string, number>>();

  const { gradeExamOptions } = useOptionHook({
    ...selectedGrade,
    fetchGradeExam: true,
  });

  const initialValues = useMemo(() => {
    let values = {};
    gradeExamOptions.forEach((e) => {
      values[e.exam_id] = 0;
    });
    return values;
  }, [gradeExamOptions]);

  useEffect(() => {
    //   get ledger of all exams
    (async () => {
      setLoadingState(true);
      const ledgers = await Promise.all(
        gradeExamOptions?.map((e) => {
          return generateReportCardHandler({
            ...selectedGrade,
            exam_id: e?.exam_id,
          });
        }),
      );
      let values = {};
      gradeExamOptions.forEach((e, key) => {
        values[e.exam_id] = ledgers[key];
      });
      setExamResults(values);
      setLoadingState(false);
    })();
  }, [gradeExamOptions]);

  const aggregateResult = useMemo(() => {
    return generateStudentLedgerHandler(examContribution, examResults);
  }, [gradeExamOptions, examResults, examContribution]);

  return (
    <PageTemplate
      title={"Student Ranking"}
      breadcrumb={[
        {
          name: "Result",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveYearFilter: true,
            haveGradeGroupFilter: true,
            customSelectFields: [
              {
                name: "top",
                options: [
                  {
                    label: "Top 5 students",
                    value: 5,
                  },
                  {
                    label: "Top 10 students",
                    value: 10,
                  },
                  {
                    label: "Top 20 students",
                    value: 20,
                  },
                ],
                defaultValue: "5",
                label: "Student",
              },
            ],
          }}
          submitValidation={{
            isGradeRequired: true,
            isYearRequired: true,
          }}
          configuration={{
            inputNumberColumns: 5,
            doSubmitOnChange: true,
            hideSubmitValuesInQuery: true,
            onSubmitHandler(query?: any): any {
              setSelectedGrade({
                ...GradeGroupFormik.initialValue(query),
              });
              setResultStudentNumber(query?.top);
              setExamResults({});
              setExamContribution({});
            },
          }}
        />
        {selectedGrade?.year_id &&
          selectedGrade?.grade_id &&
          gradeExamOptions?.length > 0 && (
            <Formik
              enableReinitialize
              initialValues={initialValues}
              onSubmit={(values) => {
                setExamContribution(values);
              }}
            >
              {({ submitForm, values }) => {
                const percentageValue = (() => {
                  let value = 0;
                  Object.keys(values).forEach((e) => {
                    value += values[e];
                  });
                  return value;
                })();
                return (
                  <div
                    className={
                      "flex flex-col gap-2 bg-gray-100 p-2 border rounded-md"
                    }
                  >
                    <span className={"font-displaySemiBold "}>
                      Enter the percentage this exam contributes to the overall
                      result.
                    </span>
                    <Form className={"flex flex-col"}>
                      {gradeExamOptions?.map((exam, key) => {
                        return (
                          <div
                            className={
                              "grid grid-cols-2 gap-2 items-center text-[14px]"
                            }
                            key={key}
                          >
                            <span>
                              {key + 1}.{" "}
                              {examOptionsObject[exam?.exam_id]?.name}
                            </span>
                            <div className={"flex items-center gap-2"}>
                              <MyTextField
                                inputSize={"sm"}
                                onChangeCallbackHandler={async () => {
                                  await submitForm();
                                }}
                                type={"number"}
                                placeholder={"eg: 80"}
                                name={`${exam.exam_id}`}
                              />
                              <span>%</span>
                            </div>
                          </div>
                        );
                      })}
                    </Form>
                    <span className={"text-red-500 "}>
                      {percentageValue > 100
                        ? "The total percentage exceeds 100%. Please adjust the values."
                        : 100 - percentageValue > 0
                          ? `Remaining percentage: ${100 - percentageValue}%.`
                          : ""}
                    </span>
                  </div>
                );
              }}
            </Formik>
          )}
        <TableComponent
          column={[
            {
              title: "SN",
              render(renderData: any, key?: number) {
                return <span>{key + 1}.</span>;
              },
            },
            {
              title: "Student",
              render(renderData: StudentResultRecordInterface) {
                return (
                  <UserTableProfile
                    user_id={renderData?.id}
                    details={{
                      firstName: renderData?.full_name,
                    }}
                  />
                );
              },
            },
            ...Object.keys(examContribution || {}).map((exam_id) => {
              return {
                title: `${examOptionsObject?.[exam_id]?.name || ""} (${
                  examContribution[exam_id]
                }%)`,
                render(renderData: StudentResultRecordInterface) {
                  return (
                    <div className={""}>
                      {renderData?.examResults?.[exam_id]?.percentage}%
                    </div>
                  );
                },
              };
            }),
            {
              title: "Aggregate Percentage",
              columnClassNameStyle: "text-white bg-blue-500",
              render(renderData: StudentResultRecordInterface, key?: number) {
                return (
                  <div className={"text-left"}>
                    {renderData?.aggregatePercentageBasedOnContribution?.toFixed(
                      2,
                    )}
                    %
                  </div>
                );
              },
            },
          ]}
          dataSource={
            Object.values(aggregateResult || {})
              ?.sort(
                (a, b) =>
                  b?.aggregatePercentageBasedOnContribution -
                  a?.aggregatePercentageBasedOnContribution,
              )
              ?.slice(0, resultStudentNumber) || []
          }
        />
      </div>
    </PageTemplate>
  );
}

export default RankPage;
