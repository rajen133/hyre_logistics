import React, { useContext, useEffect } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent, MyTextField } from "components";
import { ParamsStringEnum, YearInterface } from "interfaces";
import { AppContext } from "context";
import { PageLinks } from "routes";

import { QuestionCategoryFormikValue } from "../helpers";
import { DataContext } from "../context";

function EditQuestionCategoryPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(DataContext);

  const editID = params.id;

  useEffect(() => {
    (async () => {
      setLoadingState(true);
      await Promise.all([editID && getDetailsHandler(editID)]);
      setLoadingState(false);
    })();
  }, [editID]);

  const submitHandler = async (values, actions) => {
    editDetailsHandler(values, actions, {
      onSuccess(payload?: YearInterface): any {
        navigate(PageLinks.questionCategory.list);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Question Category" : "Create Question Category"}
      breadcrumb={[
        {
          name: "Question Category",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={QuestionCategoryFormikValue.initialValues(
          editID && details
        )}
        validationSchema={QuestionCategoryFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting, values }) => {
          return (
            <Form className={"flex flex-col gap-5 overflow-x-scroll"}>
              <div className={"grid grid-cols-2 "}>
                <MyTextField
                  name={"name"}
                  label={"Name"}
                  placeholder={"Enter question category name"}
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

export default EditQuestionCategoryPage;
