import React, { useContext, useEffect } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext } from "context";
import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { FormSubmitButtonsComponent } from "components";

import { DataContext } from "../context";
import { GradeExamForm } from "../components";
import { GradeExamFormikValue } from "../helpers";

function EditGradeExamPage() {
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
      onSuccess() {
        navigate(PageLinks.gradeExam.listGradeExam);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Grade Exam" : "Add Grade Exam"}
      breadcrumb={[
        {
          name: "Grade Exam",
        },
        {
          name: editID ? "Edit" : "Add",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={GradeExamFormikValue.initialValues(editID && details)}
        validationSchema={GradeExamFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting, values }) => {
          return (
            <Form className={"flex flex-col gap-5 "}>
              <GradeExamForm isEdit={editID ? true : false} />
              {values?.details?.length > 0 && values?.exam_id && (
                <FormSubmitButtonsComponent
                  submitButton={{
                    isLoading: isSubmitting,
                  }}
                  isEdit={editID ? true : false}
                />
              )}
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditGradeExamPage;
