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
import { decodeGradeOptionsHandler, decodeYearTypeOptionsHandler } from "utils";

function CreateYearPage() {
  const {
    handlers: { createYearHandler },
  } = useContext(YearContext);
  const {
    options: { yearType, gradeOptions },
    handlers: { getYearTypeOptionsHandler, getGradeOptionsHandler },
  } = useContext(OptionContext);

  useEffect(() => {
    getYearTypeOptionsHandler();
    getGradeOptionsHandler();
  }, []);

  const submitHandler = async (values, actions) => {
    createYearHandler(values, actions, {
      onSuccess(payload?: YearInterface): any {
        actions?.resetForm({
          values: {
            name: "",
            code: "",
            year_type_id: "",
            grade_id: "",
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
                <div className={"grid grid-cols-2 gap-5 items-start"}>
                  <MySelectField
                    isRequired
                    label={"Year Type"}
                    option={{
                      selectOptions: decodeYearTypeOptionsHandler(yearType),
                      defaultLabel: "Select year type",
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
                  <MySelectField
                    label={"Associated Grade"}
                    isClearable
                    name={"grade_id"}
                    option={{
                      selectOptions: decodeGradeOptionsHandler(gradeOptions),
                      defaultLabel: "Select associated Grade",
                    }}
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
