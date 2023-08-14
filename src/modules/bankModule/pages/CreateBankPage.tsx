import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MyTextField,
} from "components";

import { BankFormikValue } from "../helpers";
import { BankContext } from "../context";

function CreateBankPage() {
  const {
    handlers: { createBankHandler },
  } = useContext(BankContext);
  const submitHandler = async (values, actions) => {
    createBankHandler(values, actions, {
      onSuccess(): any {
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
      title={"Create Bank"}
      breadcrumb={[
        {
          name: "Bank",
        },
        {
          name: "Create",
        },
      ]}
    >
      <Formik
        initialValues={BankFormikValue.initialValues()}
        validationSchema={BankFormikValue.validationSchema}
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
                    placeholder={"eg: Nepal Rastriya Bank"}
                  />
                  <MyTextField
                    isRequired
                    label={"Code"}
                    name={"code"}
                    placeholder={"eg: NRB"}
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

export default CreateBankPage;
