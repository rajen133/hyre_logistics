import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MySelectField,
  MyTextField,
} from "components";
import { YearInterface } from "interfaces";
import { OptionContext } from "context";

import { YearFormikValue } from "../helpers";
import { YearContext } from "../context";
import { decodeYearTypeOptionsHandler } from "utils";

function CreateYearPage() {
  const {
    handlers: { createYearHandler },
  } = useContext(YearContext);
  const {
    options: { yearType },
    handlers: { getYearTypeOptionsHandler },
  } = useContext(OptionContext);

  useEffect(() => {
    getYearTypeOptionsHandler();
  }, []);

  const submitHandler = async (values, actions) => {
    createYearHandler(values, actions, {
      onSuccess(payload?: YearInterface): any {
        actions?.resetForm({
          values: {
            name: "",
            code: "",
            year_type_id: "",
          },
        });
      },
    });
  };
  return (
    <PageTemplate
      title={"Create Year"}
      breadcrumb={[
        {
          name: "Year",
        },
        {
          name: "Create",
        },
      ]}
    >
      <Formik
        initialValues={YearFormikValue.initialValues()}
        validationSchema={YearFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <FormWrapperComponent>
                <div className={"grid grid-cols-2 gap-5"}>
                  <MySelectField
                    isRequired
                    label={"Year Type"}
                    option={{
                      selectOptions: decodeYearTypeOptionsHandler(yearType),
                    }}
                    name={"year_type_id"}
                  />
                  <MyTextField
                    isRequired
                    label={"Name"}
                    name={"name"}
                    placeholder={"eg: 2070"}
                  />
                  <MyTextField
                    isRequired
                    label={"Code"}
                    name={"code"}
                    placeholder={"eg: 2070"}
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

export default CreateYearPage;
