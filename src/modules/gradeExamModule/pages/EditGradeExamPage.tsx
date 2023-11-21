import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";
import { ParamsStringEnum, YearInterface } from "interfaces";
import { AppContext } from "context";

import { GradeExamFormikValue } from "../helpers";
import { DataContext } from "../context";
import { useNavigate, useParams } from "react-router-dom";
import { PageLinks } from "routes";
import { GradeExamForm } from "../components";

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
      onSuccess(payload?: YearInterface): any {
        navigate(PageLinks.gradeExam.listGradeExam);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Grade Exam" : "Create Grade Exam"}
      breadcrumb={[
        {
          name: "Grade Exam",
        },
        {
          name: editID ? "Edit" : "Create",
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
            <Form className={"flex flex-col gap-5 overflow-x-scroll"}>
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
