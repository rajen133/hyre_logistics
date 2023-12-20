import React, { useContext, useEffect, useState } from "react";
import { Margin, Resolution, usePDF } from "react-to-pdf";

import { PageTemplate } from "templates";

import { DataContext } from "../context";
import { QuestionDetailsComponent } from "../components";
import { Form, Formik, useFormikContext } from "formik";
import { MyButton, MySelectField, MyTextField } from "../../../components";
import {
  decodeExamOptionsHandler,
  decodeGradeOptionsHandler,
  decodeGradeSubjectOptionsHandler,
  decodeQuestionCategoryOptionsHandler,
  decodeSubjectOptionsHandler,
  decodeYearOptionsHandler,
} from "../../../utils";
import { IconTypeEnum } from "../../../interfaces";
import { OptionContext } from "../../../context";
import { useOptionHook } from "../../../hooks";

function GenerateQuestionPage() {
  const {
    isLoading,
    generatedQuestions,
    handlers: { generateQuestionHandler },
  } = useContext(DataContext);

  const [isSubmitted, setSubmitted] = useState(false);
  const { toPDF, targetRef } = usePDF({
    filename: `exam-question-${Date.now()}.pdf`,
    resolution: Resolution.NORMAL,
    page: {
      margin: Margin.SMALL,
      format: "letter",
    },
  });

  return (
    <PageTemplate
      title={"Generate Question"}
      breadcrumb={[
        {
          name: "Generate Question",
        },
      ]}
    >
      <div className={"flex flex-col gap-10"}>
        <Formik
          initialValues={{
            year_id: "",
            grade_id: "",
            exam_id: "",
            no_of_questions: "",
            subject_id: [],
            included_year: [],
            question_category_id: [],
          }}
          onSubmit={(values) => {
            generateQuestionHandler(values);
            setSubmitted(true);
          }}
        >
          <Form className={"flex flex-col gap-2"}>
            <FilterComponent />
            <div className={"flex items-center justify-end gap-2"}>
              {generatedQuestions?.length > 0 && (
                <MyButton
                  size={"md"}
                  colorType={"white"}
                  type={"button"}
                  onClick={() => toPDF()}
                  name={"Download Questions"}
                  iconType={IconTypeEnum.DOWNLOAD}
                />
              )}
              <MyButton size={"md"} type={"submit"} name={"Filter"} />
            </div>
          </Form>
        </Formik>
        {isLoading && (
          <div className={"text-center text-gray-300 text-[14px]"}>
            Please wait, Generating Questions
          </div>
        )}
        {!isLoading && isSubmitted && generatedQuestions?.length < 1 && (
          <div className={"text-center text-gray-300 text-[14px]"}>
            Questions not found
          </div>
        )}
        <div className={"flex flex-col gap-5 pb-10"} ref={targetRef}>
          {generatedQuestions?.map((e, key) => {
            return (
              <QuestionDetailsComponent key={key} index={key + 1} details={e} />
            );
          })}
        </div>
      </div>
    </PageTemplate>
  );
}

const FilterComponent = () => {
  const { values, setFieldValue } = useFormikContext<any>();
  const {
    options: {
      yearOptions,
      gradeOptions,
      examOptions,
      questionCategoryOptions,
    },
    optionObjects: { subjectOptionsObject },
  } = useContext(OptionContext);
  const { gradeSubjectOptions } = useOptionHook({
    yearID: values?.year_id,
    gradeID: values?.grade_id,
    fetchGradeSubject: values?.year_id && values?.grade_id ? true : false,
  });
  return (
    <div className={"grid grid-cols-4 gap-2 items-start"}>
      <MySelectField
        inputSize={"sm"}
        option={{
          selectOptions: decodeYearOptionsHandler(yearOptions),
          callbackHandler(value) {
            setFieldValue("subject_id", []);
          },
        }}
        label={"Year"}
        name={"year_id"}
      />
      <MySelectField
        inputSize={"sm"}
        option={{
          selectOptions: decodeGradeOptionsHandler(gradeOptions),
          callbackHandler(value) {
            setFieldValue("subject_id", []);
          },
        }}
        label={"Grade"}
        name={"grade_id"}
      />{" "}
      <MySelectField
        inputSize={"sm"}
        option={{
          selectOptions: decodeGradeSubjectOptionsHandler(
            gradeSubjectOptions,
            subjectOptionsObject
          ),
        }}
        disabled={!values?.year_id || !values?.grade_id}
        label={"Subject"}
        name={"subject_id"}
      />
      <MySelectField
        inputSize={"sm"}
        option={{
          selectOptions: decodeExamOptionsHandler(examOptions),
        }}
        label={"Exam"}
        name={"exam_id"}
      />
      <MySelectField
        inputSize={"sm"}
        option={{
          selectOptions: decodeYearOptionsHandler(yearOptions),
        }}
        label={"Include Year"}
        name={"included_year"}
      />
      <MySelectField
        inputSize={"sm"}
        option={{
          selectOptions: decodeQuestionCategoryOptionsHandler(
            questionCategoryOptions
          ),
        }}
        label={"Question Category"}
        name={"question_category_id"}
      />
      <MyTextField
        inputSize={"sm"}
        type={"number"}
        label={"No of question"}
        name={"no_of_questions"}
      />
    </div>
  );
};

export default GenerateQuestionPage;
