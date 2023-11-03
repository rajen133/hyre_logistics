import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";

import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";
import { AssignmentInterface, ParamsStringEnum } from "interfaces";

import { AssignmentFormikValues } from "../helpers";
import { AssignmentContext } from "../context";
import { AssignmentForm } from "../components";
import { useParams } from "react-router-dom";
import { AppContext } from "../../../context";

function EditAssignmentPage() {
  const params = useParams<ParamsStringEnum>();
  const editID = params?.id;
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    assignmentDetails,
    handlers: { editAssignmentHandler, getAssignmentDetailsHandler },
  } = useContext(AssignmentContext);

  const submitHandler = async (values, actions) => {
    editAssignmentHandler(values, actions, {
      onSuccess(payload?: AssignmentInterface): any {},
    });
  };
  useEffect(() => {
    (async () => {
      if (editID) {
        setLoadingState(true);
        await getAssignmentDetailsHandler(editID);
        setLoadingState(false);
      }
    })();
  }, [editID]);
  return (
    <PageTemplate
      title={editID ? "Edit Assignment" : "Create Assignment"}
      breadcrumb={[
        {
          name: "Assignment",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={AssignmentFormikValues.initialValues(
          editID && assignmentDetails
        )}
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
                isEdit={editID ? true : false}
              />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditAssignmentPage;
