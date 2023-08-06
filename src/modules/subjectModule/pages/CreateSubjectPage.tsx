import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MyTextField,
} from "components";
import { SectionInterface } from "interfaces";

import { SubjectFormikValue } from "../helpers";
import { SubjectContext } from "../context";

function CreateSubjectPage() {
  const {
    handlers: { createSubjectHandler },
  } = useContext(SubjectContext);
  const submitHandler = async (values, actions) => {
    createSubjectHandler(values, actions, {
      onSuccess(payload?: SectionInterface): any {
        actions?.resetForm({
          values: {
            name: "",
            code: "",
            priority: "",
            credit_hour: "",
          },
        });
      },
    });
  };
  return (
    <PageTemplate
      title={"Create Subject"}
      breadcrumb={[
        {
          name: "Subject",
        },
        {
          name: "Create",
        },
      ]}
    >
      <Formik
        initialValues={SubjectFormikValue.initialValues()}
        validationSchema={SubjectFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <FormWrapperComponent>
                <div className={"grid grid-cols-2 gap-5"}>
                  <MyTextField
                    isRequired
                    label={"Name"}
                    name={"name"}
                    placeholder={"eg: Compulsory Nepali"}
                  />
                  <MyTextField
                    isRequired
                    label={"Code"}
                    name={"code"}
                    placeholder={"eg: NEP-101"}
                  />
                  <MyTextField
                    isRequired
                    type={"number"}
                    label={"Priority"}
                    name={"priority"}
                    placeholder={"eg: 1"}
                  />
                  <MyTextField
                    isRequired
                    type={"number"}
                    label={"Credit Hour"}
                    name={"credit_hour"}
                    placeholder={"eg: 4"}
                  />
                </div>
              </FormWrapperComponent>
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

export default CreateSubjectPage;
