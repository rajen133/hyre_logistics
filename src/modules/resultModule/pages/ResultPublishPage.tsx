import React, { useContext } from "react";
import { Form, Formik, useFormikContext } from "formik";

import { useOptionHook } from "hooks";
import { PageTemplate } from "templates";
import { OptionContext } from "context";
import { AD_BSForm, GradeGroupForm } from "contents";
import { decodeGradeExamOptionsHandler } from "utils";
import { GradeGroupFormFieldInterface } from "interfaces";
import { FormSubmitButtonsComponent, MySelectField } from "components";

import { ResultDataContext } from "../context";
import { PublishResultFormikValue } from "../helpers";

function ResultPublishPage() {
  const {
    handlers: { publishResultHandler },
  } = useContext(ResultDataContext);

  const submitHandler = (value) => {
    publishResultHandler(value, {
      onSuccess(payload): any {},
    });
  };
  return (
    <PageTemplate
      title={"Publish Result"}
      breadcrumb={[
        {
          name: "Result",
        },
        {
          name: "Publish",
        },
      ]}
    >
      <Formik
        initialValues={PublishResultFormikValue.initialValues()}
        validationSchema={PublishResultFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        <Form className={"flex flex-col gap-5  w-full"}>
          <ResultPublishForm />
          <FormSubmitButtonsComponent
            submitButton={{
              title: "Publish",
            }}
          />
        </Form>
      </Formik>
    </PageTemplate>
  );
}
function ResultPublishForm() {
  const { values } = useFormikContext<GradeGroupFormFieldInterface>();
  const {
    optionObjects: { examOptionsObject },
  } = useContext(OptionContext);
  const { gradeExamOptions } = useOptionHook({
    fetchGradeExam: true,
    grade_id: values?.grade_id,
    year_id: values?.year_id,
  });
  return (
    <div className={"grid grid-cols-3 items-start gap-2"}>
      <GradeGroupForm showLabel />
      <MySelectField
        option={{
          selectOptions: decodeGradeExamOptionsHandler(
            gradeExamOptions,
            examOptionsObject,
            true,
          ),
        }}
        isRequired
        label={"Exam"}
        name={"exam_id"}
      />
      <AD_BSForm name={"issue_date"} label={"Issue Date"} isRequired />
    </div>
  );
}

export default ResultPublishPage;
