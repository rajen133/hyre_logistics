import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MyTextField,
} from "components";

import { GradeFormikValue } from "../helpers";
import { GradeContext } from "../context";
import { GradeInterface } from "../../../interfaces";

function CreateGradePage() {
  const {
    handlers: { createGradeHandler },
  } = useContext(GradeContext);
  const submitHandler = async (values, actions) => {
    createGradeHandler(values, actions, {
      onSuccess(payload?: GradeInterface): any {
        actions?.resetForm({
          values: {
            name: "",
            code: "",
          },
        });
      },
    });
  };
  return (
    <PageTemplate
      title={"Create Grade"}
      breadcrumb={[
        {
          name: "Grade",
        },
        {
          name: "Create Grade",
        },
      ]}
    >
      <Formik
        initialValues={GradeFormikValue.initialValues()}
        validationSchema={GradeFormikValue.validationSchema}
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
                    placeholder={"eg: Grade 5"}
                  />
                  <MyTextField
                    isRequired
                    label={"Code"}
                    name={"code"}
                    placeholder={"eg: V"}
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

export default CreateGradePage;
