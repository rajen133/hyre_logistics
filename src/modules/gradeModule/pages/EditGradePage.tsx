import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MyTextField,
} from "components";
import { ParamsStringEnum } from "interfaces";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "context";

import { GradeFormikValue } from "../helpers";
import { GradeContext } from "../context";
import { PageLinks } from "../../../routes";

function EditGradePage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    gradeDetails,
    handlers: { editGradeHandler, getGradeDetailsHandler },
  } = useContext(GradeContext);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const submitHandler = async (values, actions) => {
    editGradeHandler(values, actions, {
      onSuccess(): any {
        navigate(PageLinks.grade.viewGrade);
      },
    });
  };
  const editID = params?.id;
  useEffect(() => {
    (async () => {
      if (editID) {
        setLoadingState(true);
        getGradeDetailsHandler(editID);
        setLoadingState(false);
      }
    })();
  }, [editID]);

  return (
    <PageTemplate
      title={editID ? "Edit Grade" : "Create Grade"}
      breadcrumb={[
        {
          name: "Grade",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={GradeFormikValue.initialValues(
          editID && { id: editID, ...gradeDetails }
        )}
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
                isEdit={editID ? true : false}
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

export default EditGradePage;
