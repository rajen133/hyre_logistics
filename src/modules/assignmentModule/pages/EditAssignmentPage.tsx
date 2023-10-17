import React, { useContext } from "react";

import { Form, Formik } from "formik";

import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";
import { AssignmentInterface } from "interfaces";

import { AssignmentFormikValues } from "../helpers";
import { AssignmentContext } from "../context";
import { AssignmentForm } from "../components";

function EditAssignmentPage() {
  const {
    handlers: { editAssignmentHandler },
  } = useContext(AssignmentContext);

  const submitHandler = async (values, actions) => {
    editAssignmentHandler(values, actions, {
      onSuccess(payload?: AssignmentInterface): any {},
    });
  };
  return (
    <PageTemplate
      transparentBg={true}
      title={"Create Assignment"}
      breadcrumb={[
        {
          name: "Assignment",
        },
        {
          name: "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={AssignmentFormikValues.initialValues()}
        validationSchema={AssignmentFormikValues.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <AssignmentForm />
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

export default EditAssignmentPage;
