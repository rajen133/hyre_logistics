import React, { useContext, useState } from "react";

import { PageTemplate } from "templates";
import { MyButton, MySelectField } from "components";

import { DataContext } from "../context";
import { GradeExamDetails } from "../components";
import { AppContext, OptionContext } from "context";
import {
  decodeExamOptionsHandler,
  decodeGradeOptionsHandler,
  decodeYearOptionsHandler,
} from "utils";
import { Form, Formik } from "formik";
import * as yup from "yup";
import { IconTypeEnum } from "interfaces";
import { Margin, Resolution, usePDF } from "react-to-pdf";

function ExamSchedulePage() {
  const [isSubmitted, setSubmitted] = useState(false);
  const {
    options: { yearOptions, gradeOptions, examOptions },
  } = useContext(OptionContext);
  const {
    state: { activeYear },
  } = useContext(AppContext);
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(DataContext);
  const { toPDF, targetRef } = usePDF({
    filename: `exam-schedule-${Date.now()}.pdf`,
    resolution: Resolution.NORMAL,
    page: {
      margin: Margin.SMALL,
      format: "letter",
    },
  });

  return (
    <PageTemplate
      title={"Exam Schedule"}
      breadcrumb={[
        {
          name: "Examination",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <Formik
          enableReinitialize
          initialValues={{
            year_id: activeYear || "",
            grade_id: [],
            exam_id: "",
          }}
          validationSchema={yup.object().shape({
            year_id: yup.string().required("Year is required"),
            exam_id: yup.string().required("Exam is required"),
          })}
          onSubmit={(values) => {
            getListsHandler(values);
            setSubmitted(true);
          }}
        >
          {({ handleSubmit }) => {
            return (
              <Form className={"flex flex-col gap-2"}>
                <div className={"grid grid-cols-3 gap-2 items-start"}>
                  <MySelectField
                    isRequired
                    inputSize={"sm"}
                    option={{
                      selectOptions: decodeYearOptionsHandler(yearOptions),
                      callbackHandler() {
                        handleSubmit();
                      },
                    }}
                    label={"Year"}
                    name={"year_id"}
                  />
                  <MySelectField
                    isRequired
                    inputSize={"sm"}
                    option={{
                      selectOptions: decodeExamOptionsHandler(examOptions),
                      callbackHandler() {
                        handleSubmit();
                      },
                    }}
                    label={"Exam"}
                    name={"exam_id"}
                  />
                  <MySelectField
                    inputSize={"sm"}
                    option={{
                      selectOptions: decodeGradeOptionsHandler(gradeOptions),
                      callbackHandler() {
                        handleSubmit();
                      },
                    }}
                    label={"Grade"}
                    name={"grade_id"}
                  />
                </div>
                <div className={"flex items-center justify-end gap-2"}>
                  {lists?.length > 0 && (
                    <MyButton
                      size={"md"}
                      colorType={"white"}
                      type={"button"}
                      onClick={() => toPDF()}
                      name={"Download Schedule"}
                      iconType={IconTypeEnum.DOWNLOAD}
                    />
                  )}
                </div>
              </Form>
            );
          }}
        </Formik>
        {isLoading && (
          <div className={"text-center text-gray-300 text-[14px]"}>
            Please wait, Generating Exam Schedule
          </div>
        )}
        {!isLoading && isSubmitted && lists?.length < 1 && (
          <div className={"text-center text-gray-300 text-[14px]"}>
            Exam schedule not found
          </div>
        )}
        <div className={"grid grid-cols-2 gap-5"} ref={targetRef}>
          {lists?.map((e, key) => {
            return <GradeExamDetails details={e} key={key} />;
          })}
        </div>
      </div>
    </PageTemplate>
  );
}

export default ExamSchedulePage;
