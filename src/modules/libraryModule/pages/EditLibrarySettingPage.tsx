import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { useParams } from "react-router-dom";

import { AppContext } from "context";
import { PageTemplate } from "templates";
import { DateTypeEum, IconTypeEnum, ParamsStringEnum } from "interfaces";
import {
  FormSubmitButtonsComponent,
  MyCheckInput,
  MyTextField,
} from "components";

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
            <Form className={"flex flex-col "}>
              <div
                className={"grid items-center grid-cols-3 border-b-[1px] py-3"}
              >
                <div className={""}>
                  <span>Default Validity Day</span>
                </div>
                <div className={"flex items-center gap-10 col-span-2"}>
                  <MyTextField
                    name={"default_validity_day"}
                    placeholder={"eg: 5"}
                    type={"number"}
                  />
                </div>
              </div>
              <div
                className={"grid items-center grid-cols-3 border-b-[1px] py-3"}
              >
                <div className={""}>
                  <span>Fine Base for Student</span>
                </div>
                <div className={"flex items-center gap-10 col-span-2"}>
                  <MyTextField
                    name={"base_fine_student"}
                    placeholder={"eg: 5"}
                    type={"number"}
                  />
                </div>
              </div>
              <div
                className={"grid items-center grid-cols-3 border-b-[1px] py-3"}
              >
                <div className={""}>
                  <span>Fine Per day for Student</span>
                </div>
                <div className={"flex items-center gap-10 col-span-2"}>
                  <MyTextField
                    name={"per_day_fine_student"}
                    placeholder={"eg: 5"}
                    type={"number"}
                  />
                </div>
              </div>
              <div
                className={"grid items-center grid-cols-3 border-b-[1px] py-3"}
              >
                <div className={""}>
                  <span>Fine Base for Staff</span>
                </div>
                <div className={"flex items-center gap-10 col-span-2"}>
                  <MyTextField
                    name={"base_fine_staff"}
                    placeholder={"eg: 5"}
                    type={"number"}
                  />
                </div>
              </div>
              <div className={"grid items-center grid-cols-3 py-3"}>
                <div className={""}>
                  <span>Fine Per day for Staff</span>
                </div>
                <div className={"flex items-center gap-10 col-span-2"}>
                  <MyTextField
                    name={"per_day_fine_staff"}
                    placeholder={"eg: 5"}
                    type={"number"}
                  />
                </div>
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
