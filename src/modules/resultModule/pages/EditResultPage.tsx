import React, { useContext } from "react";
import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";

import { DataContext } from "../context";
import { ResultForm } from "../components";
import { ResultFormikValue } from "../helpers";
import { ResultFormikInterface } from "../interfaces";

function EditResultPage() {
  const {
    handlers: { editDetailsHandler },
  } = useContext(DataContext);

  const submitHandler = (value, actions) => {
    let payload: ResultFormikInterface = { ...value };
    payload.marks = payload?.marks?.map((e) => {
      return ResultFormikValue?.marksValues({
        student_id: e?.student_id,
        subject_id: payload?.subject_id ? payload?.subject_id : e.subject_id,
        obtained_marks: {
          cas: e?.obtained_marks?.cas,
          pr: e?.obtained_marks?.pr,
          th: e?.obtained_marks?.th,
        },
      });
    });
    editDetailsHandler(payload, actions, {
      onSuccess(payload): any {},
    });
  };
  return (
    <PageTemplate
      title={"Create Result"}
      breadcrumb={[
        {
          name: "Question",
        },
        {
          name: "Create",
        },
      ]}
    >
      <Formik
        initialValues={ResultFormikValue.initialValues({})}
        validationSchema={ResultFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ values }) => {
          return (
            <Form className={"flex flex-col gap-5 overflow-x-scroll"}>
              <ResultForm />
              {values?.marks?.length > 0 && <FormSubmitButtonsComponent />}
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditResultPage;
