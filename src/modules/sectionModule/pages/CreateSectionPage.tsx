import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MyTextField,
} from "components";
import { SectionInterface } from "interfaces";

import { SectionFormikValue } from "../helpers";
import { SectionContext } from "../context";

function CreateSectionPage() {
  const {
    handlers: { createSectionHandler },
  } = useContext(SectionContext);
  const submitHandler = async (values, actions) => {
    createSectionHandler(values, actions, {
      onSuccess(payload?: SectionInterface): any {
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
      title={"Create Section"}
      breadcrumb={[
        {
          name: "Section",
        },
        {
          name: "Create Section",
        },
      ]}
    >
      <Formik
        initialValues={SectionFormikValue.initialValues()}
        validationSchema={SectionFormikValue.validationSchema}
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
                    placeholder={"eg: Bhaktapur"}
                  />
                  <MyTextField
                    isRequired
                    label={"Code"}
                    name={"code"}
                    placeholder={"eg: B"}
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

export default CreateSectionPage;
