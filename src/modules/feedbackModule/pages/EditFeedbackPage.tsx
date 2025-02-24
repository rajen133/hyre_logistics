import React, { useContext, useEffect } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { AppContext, FeedbackSuggestionContext } from "context";
import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";
import { FeedbackSuggestionInterface, ParamsStringEnum } from "interfaces";

import { FeedbackSuggestionFormik } from "../helpers";
import { FeedbackSuggestionForm } from "../components";
import { PageLinks } from "routes";

function EditFeedbackPage() {
  const params = useParams<ParamsStringEnum>();
  const editID = params?.id;
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(FeedbackSuggestionContext);

  const submitHandler = async (
    values: Partial<FeedbackSuggestionInterface>,
    actions: any,
  ) => {
    if (values?.suggestion?.staff_id) {
      values.to_user_id = values?.suggestion?.staff_id;
    }
    editDetailsHandler(values, actions, {
      onSuccess(payload) {
        navigate(PageLinks.feedbackSuggestion.list);
      },
    });
  };
  useEffect(() => {
    (async () => {
      if (editID) {
        setLoadingState(true);
        await getDetailsHandler(editID);
        setLoadingState(false);
      }
    })();
  }, [editID]);
  return (
    <PageTemplate
      title={
        editID ? "Edit Feedback & Suggestion" : "Create Feedback & Suggestion"
      }
      haveBackPath={{
        path: PageLinks.feedbackSuggestion.list,
        name: "Back",
      }}
    >
      <Formik
        enableReinitialize
        initialValues={FeedbackSuggestionFormik.initialValues(
          editID && details,
        )}
        validationSchema={FeedbackSuggestionFormik.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <FeedbackSuggestionForm />
              <FormSubmitButtonsComponent
                submitButton={{
                  isLoading: isSubmitting,
                }}
                isEdit={!!editID}
              />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditFeedbackPage;
