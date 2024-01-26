import React, { useContext } from "react";
import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";

import { ResultDataContext } from "../context";
import { ResultForm } from "../components";
import { ResultFormikValue } from "../helpers";
import { ResultFormikInterface } from "../interfaces";

function EditResultPage() {
  const {
    handlers: { editDetailsHandler },
  } = useContext(ResultDataContext);

  const submitHandler = (value, actions) => {
    let payload: ResultFormikInterface = { ...value };
    let marks = [];
    payload?.marks?.forEach((e) => {
      const identicalSubjectMarks = e?.subjects?.map((subject) => {
        return {
          student_id: e?.student_id,
          subject_id: subject?.subject_id,
          obtained_marks: {
            th: subject?.obtained_marks?.th,
            pr: subject?.obtained_marks?.pr,
          },
        };
      });
      identicalSubjectMarks?.forEach((e) => {
        // push only if subjectID is selected
        if (
          payload?.subject_id?.includes(e?.subject_id) &&
          (e?.obtained_marks?.pr || e?.obtained_marks?.th)
        ) {
          marks.push(e);
        }
      });
    });
    payload.marks = marks;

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
          name: "Add",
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
            <Form
              className={
                "flex flex-col gap-5 overflow-x-scroll hideScroll w-full"
              }
            >
              <ResultForm />
              {values?.marks?.length > 0 && values?.subject_id?.length > 0 && (
                <FormSubmitButtonsComponent />
              )}
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditResultPage;
