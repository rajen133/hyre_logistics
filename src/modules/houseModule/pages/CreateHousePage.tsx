import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MyTextField,
} from "components";
import { HouseInterface } from "interfaces";

import { HouseFormikValue } from "../helpers";
import { HouseContext } from "../context";

function CreateHousePage() {
  const {
    handlers: { createHouseHandler },
  } = useContext(HouseContext);
  const submitHandler = async (values, actions) => {
    createHouseHandler(values, actions, {
      onSuccess(payload?: HouseInterface): any {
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
      title={"Create House"}
      breadcrumb={[
        {
          name: "House",
        },
        {
          name: "Create",
        },
      ]}
    >
      <Formik
        initialValues={HouseFormikValue.initialValues()}
        validationSchema={HouseFormikValue.validationSchema}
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
                    placeholder={"eg: Blue"}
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

export default CreateHousePage;
