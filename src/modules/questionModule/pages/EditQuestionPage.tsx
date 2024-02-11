import React, { useContext, useEffect } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import { AppContext } from "context";
import { FormSubmitButtonsComponent } from "components";
import {
  ParamsStringEnum,
  QuestionTextTypeEnum,
  QuestionTypeEnum,
} from "interfaces";

import { DataContext } from "../context";
import { QuestionForm } from "../components";
import { QuestionFormikValue } from "../helpers";
import { QuestionFormikInterface } from "../interface";

function EditQuestionPage() {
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

  const submitHandler = (val, actions) => {
    let values: Partial<QuestionFormikInterface> = { ...val };
    let payload = {
      ...(values?.id && { id: values?.id }),
      year_id: values?.year_id,
      grade_id: values?.grade_id,
      level_id: values?.level_id,
      stream_id: values?.stream_id,
      subject_id: values?.subject_id,
      type: values?.type,
      unit:
        typeof values?.unit === "string"
          ? parseInt(values?.unit)
          : values?.unit,
      question_type_id: values?.question_type_id,
      question_category_id: values?.question_category_id,
      marks:
        typeof values?.marks === "string"
          ? parseInt(values?.marks)
          : values?.marks,
      question:
        values?.type === QuestionTextTypeEnum.TEXT
          ? values?.question
          : values?.question_image,
      ...(values?.question_type_id === QuestionTypeEnum.SUBJECTIVE
        ? { answer: values?.answer }
        : {
            answers: Array?.isArray(values?.answers)
              ? values?.answers?.map((e) => {
                  return {
                    type: e?.type,
                    answer:
                      e?.type === QuestionTextTypeEnum.IMAGE
                        ? e?.answer_image
                        : e?.answer,
                  };
                })
              : [],
          }),

      // only if objective
      ...(values?.question_type_id === QuestionTypeEnum.OBJECTIVE
        ? { correct_answer: values?.correct_answer }
        : {}),
    };
    editDetailsHandler(payload, actions, {
      onSuccess(payload): any {
        navigate(PageLinks.question.list);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Question" : "Add Question"}
      breadcrumb={[
        {
          name: "Question",
        },
        {
          name: editID ? "Edit" : "Add",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={QuestionFormikValue.initialValues(editID && details)}
        validationSchema={QuestionFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        <Form className={"flex flex-col gap-5 overflow-x-scroll"}>
          <QuestionForm />
          <FormSubmitButtonsComponent isEdit={editID ? true : false} />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditQuestionPage;
