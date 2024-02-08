import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { useParams } from "react-router-dom";

import { AppContext } from "context";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { FormSubmitButtonsComponent, MyTextField } from "components";

import { LibrarySettingFormikValue } from "../helpers";
import { BookDataContext } from "../context";

function EditLibrarySettingPage() {
  const params = useParams<ParamsStringEnum>();
  const {
    state: { librarySettings },
    handlers: { getLibrarySettingHandler },
  } = useContext(AppContext);
  const {
    handlers: { editLibraryDetailsHandler },
  } = useContext(BookDataContext);
  const editID = params.id;
  const submitHandler = async (values, actions) => {
    let payload = Object.keys(values).map((e) => {
      return { title: e, value: String(values[e]), type: "number" };
    });
    editLibraryDetailsHandler({ data: payload }, actions, {
      onSuccess(): any {
        getLibrarySettingHandler();
      },
    });
  };

  return (
    <PageTemplate
      title={"Library Setting"}
      breadcrumb={[
        {
          name: "Setup",
        },
        {
          name: "Library",
        },
        {
          name: "Setting",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={LibrarySettingFormikValue.initialValues(librarySettings)}
        validationSchema={LibrarySettingFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <div className={"grid grid-cols-3 gap-2"}>
                <MyTextField
                  name={"default_validity_day"}
                  placeholder={"eg: 5"}
                  type={"number"}
                  label={"Default Validity Day"}
                />
                <MyTextField
                  name={"base_fine_student"}
                  placeholder={"eg: 5"}
                  type={"number"}
                  label={"Fine Base for Student"}
                />
                <MyTextField
                  name={"per_day_fine_student"}
                  placeholder={"eg: 5"}
                  type={"number"}
                  label={"Fine Per day for Student"}
                />
                <MyTextField
                  name={"base_fine_staff"}
                  placeholder={"eg: 5"}
                  type={"number"}
                  label={"Fine Base for Staff"}
                />
                <MyTextField
                  name={"per_day_fine_staff"}
                  placeholder={"eg: 5"}
                  type={"number"}
                  label={"Fine Per day for Staff "}
                />
              </div>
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

export default EditLibrarySettingPage;
