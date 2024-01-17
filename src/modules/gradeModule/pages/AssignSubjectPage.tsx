import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { useSearchParams } from "react-router-dom";

import { PageTemplate } from "templates";
import { AppContext } from "context";
import { FormSubmitButtonsComponent } from "components";
import { QueryStringEnum } from "interfaces";

import { GradeContext } from "../context";
import { AssignSubjectForm } from "../components";
import { AssignSubjectFormikValue } from "../helpers";
import { AssignSubjectPayloadInterface } from "../interfaces";

function AssignSubjectPage() {
  const {
    handlers: { setErrorState, setSuccessState },
  } = useContext(AppContext);
  const [query] = useSearchParams();
  const gradeId = query.get(QueryStringEnum.GRADE_ID);
  const {
    handlers: { assignSubjectHandler },
  } = useContext(GradeContext);
  const submitHandler = async (
    values: AssignSubjectPayloadInterface,
    actions
  ) => {
    if (values?.subjects?.length < 1) {
      setErrorState(true, "Should have at least one subject");
      return;
    }
    assignSubjectHandler(values, actions, {
      onSuccess(payload) {
        actions?.resetForm({
          values: {
            year_id: "",
            subjects: [AssignSubjectFormikValue.subjectsInitialValues()],
          },
        });
        setSuccessState(true, "Subject assigned successfully");
      },
    });
  };
  return (
    <PageTemplate
      title={"Assign Subjects"}
      breadcrumb={[
        {
          name: "Grade",
        },
      ]}
    >
      <Formik
        initialValues={AssignSubjectFormikValue.initialValues({
          grade_id: gradeId,
        })}
        validationSchema={AssignSubjectFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <AssignSubjectForm />
              <FormSubmitButtonsComponent
                submitButton={{
                  isLoading: isSubmitting,
                }}
              />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default AssignSubjectPage;
