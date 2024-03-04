import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { NotificationInterface } from "interfaces";
import { FormSubmitButtonsComponent } from "components";

import { NotificationContext } from "../context";
import { NotificationForm } from "../components";
import { NotificationFormikValues } from "../helpers";

function EditNotificationPage() {
  const navigate = useNavigate();

  const {
    handlers: { editDetailsHandler },
  } = useContext(NotificationContext);

  const submitHandler = async (values: any, actions: any) => {
    let payload: NotificationInterface = { ...values };
    Object.keys(payload).forEach((e) => {
      if (!payload[e]) {
        delete payload[e];
      }
    });

    editDetailsHandler(payload, actions, {
      onSuccess(): any {
        navigate(PageLinks.notification.list);
      },
    });
  };

  return (
    <PageTemplate
      title={"Send Notification"}
      breadcrumb={[
        {
          name: "Notification",
        },
        {
          name: "Send Notification",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={NotificationFormikValues.initialValues()}
        validationSchema={NotificationFormikValues.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-3"}>
              <NotificationForm />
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

export default EditNotificationPage;
