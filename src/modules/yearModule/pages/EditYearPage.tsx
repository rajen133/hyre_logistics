import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MySelectField,
  MyTextField,
} from "components";
import { ParamsStringEnum, YearInterface } from "interfaces";
import { AppContext, OptionContext } from "context";

import { YearFormikValue } from "../helpers";
import { YearContext } from "../context";
import { decodeGradeOptionsHandler, decodeYearTypeOptionsHandler } from "utils";
import { useNavigate, useParams } from "react-router-dom";
import { PageLinks } from "routes";

function EditYearPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    yearDetails,
    handlers: { editYearHandler, getYearDetailsHandler },
  } = useContext(YearContext);
  const {
    options: { yearType, gradeOptions },
    handlers: { getYearTypeOptionsHandler, getGradeOptionsHandler },
  } = useContext(OptionContext);
  const editID = params.id;
  useEffect(() => {
    (async () => {
      setLoadingState(true);
      await Promise.all([
        editID && getYearDetailsHandler(editID),
        getYearTypeOptionsHandler(),
        getGradeOptionsHandler(),
      ]);
      setLoadingState(false);
    })();
  }, [editID]);

  const submitHandler = async (values, actions) => {
    editYearHandler(values, actions, {
      onSuccess(payload?: YearInterface): any {
        navigate(PageLinks.year.viewYear);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Year" : "Create Year"}
      breadcrumb={[
        {
          name: "Year",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={YearFormikValue.initialValues(editID && yearDetails)}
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
                isEdit={editID ? true : false}
              />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditYearPage;
