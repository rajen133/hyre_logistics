import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import {
  FormSubmitButtonsComponent,
  MyCheckInput,
  MySelectField,
  MyTextField,
} from "components";
import { ParamsStringEnum, YearInterface } from "interfaces";
import { AppContext, OptionContext } from "context";

import { ExamFormikValue } from "../helpers";
import { DataContext } from "../context";
import { useNavigate, useParams } from "react-router-dom";
import { PageLinks } from "routes";
import { decodeExamTypeOptionsHandler } from "../../../utils";

function EditExamPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    options: { examTypeOptions },
  } = useContext(OptionContext);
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
        navigate(PageLinks.exam.listExam);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Exam" : "Create Exam"}
      breadcrumb={[
        {
          name: "Exam",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={ExamFormikValue.initialValues(editID && details)}
        validationSchema={ExamFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <div className={"grid grid-cols-2 gap-5 items-start"}>
                <MySelectField
                  option={{
                    selectOptions:
                      decodeExamTypeOptionsHandler(examTypeOptions),
                  }}
                  name={"exam_type_id"}
                  label={"Exam Type"}
                />
                <MyTextField
                  isRequired
                  label={"Name"}
                  name={"name"}
                  placeholder={"eg: First Terminal Examination"}
                />
                <MyCheckInput
                  name={"section_wise"}
                  label={"Is Section Wise?"}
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

export default EditExamPage;
