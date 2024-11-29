import React, { useContext } from "react";
import { Form, Formik } from "formik";
import { PageTemplate } from "templates";

import { ResultDataContext } from "../context";
import { ResultForm } from "../components";
import { ResultFormikValue } from "../helpers";
import { ResultFormikInterface } from "../interfaces";
import { useAuthorizationHook } from "hooks";

function EditResultPage() {
  const {
    handlers: { editDetailsHandler },
  } = useContext(ResultDataContext);
  const { canHaveCASMarks, canHaveTHMarks, canHavePRMarks } =
    useAuthorizationHook();

  const submitHandler = (values: any, actions: any) => {
    let payload = {
      year_id: values?.year_id,
      grade_id: values?.grade_id,
      ...(values?.stream_id ? { stream_id: values?.stream_id } : {}),
      ...(values?.level_id ? { level_id: values?.level_id } : {}),
      ...(values?.section_id ? { section_id: values?.section_id } : {}),
      exam_id: values?.exam_id,
      marks: [],
    };
    const marks = [];

    values?.marks?.forEach((e) => {
      if (
        e?.obtained_marks?.th ||
        e?.obtained_marks?.pr ||
        e?.obtained_marks?.cas
      ) {
        marks.push({
          student_id: e?.student_id,
          subject_id: values?.subject_id,
          obtained_marks: {
            ...(canHaveCASMarks ? { cas: e?.obtained_marks?.cas } : {}),
            ...(canHaveTHMarks ? { th: e?.obtained_marks?.th } : {}),
            ...(canHavePRMarks ? { pr: e?.obtained_marks?.pr } : {}),
          },
        });
      }
    });
    payload.marks = marks;

    editDetailsHandler(payload, actions, {
      onSuccess(payload): any {},
    });
  };
  return (
    <PageTemplate
      transparentBg
      title={"Grade wise marks"}
      breadcrumb={[
        {
          name: "Result",
        },
        {
          name: "Grade wise marks",
        },
      ]}
    >
      <Formik
        initialValues={ResultFormikValue.initialValues({})}
        validationSchema={ResultFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        <Form className={"overflow-x-scroll hideScroll w-full h-full"}>
          <ResultForm />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditResultPage;
