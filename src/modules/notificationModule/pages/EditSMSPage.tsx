import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext } from "context";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";
import { EventInterface, ParamsStringEnum, SMSInterface } from "interfaces";

import { SMSDataContext } from "../context";
import { getValidPhoneNumbersHandler, SMSFormikValues } from "../helpers";
import { SMSForm } from "../components";

function EditSMSPage() {
  const params = useParams<ParamsStringEnum>();
  const editID = params?.id;
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);

  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(SMSDataContext);

  const submitHandler = async (values, actions) => {
    let payload: SMSInterface = { ...values };
    if (payload?.hasOwnProperty("grade_id") && !payload?.grade_id) {
      delete payload["grade_id"];
    }
    if (payload?.hasOwnProperty("section_id") && !payload?.section_id) {
      delete payload["section_id"];
    }
    if (payload?.recipients) {
      payload.recipient = getValidPhoneNumbersHandler(payload?.recipients);
      delete payload["recipients"];
    }
    editDetailsHandler(payload, actions, {
      onSuccess(): any {
        navigate(PageLinks.sms.list);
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
      title={editID ? "Edit SMS" : "Add SMS"}
      breadcrumb={[
        {
          name: "Notification",
        },
        {
          name: "SMS",
        },
        {
          name: editID ? "Edit" : "Add",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={SMSFormikValues.initialValues(editID && details)}
        validationSchema={SMSFormikValues.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-3"}>
              <SMSForm />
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

export default EditSMSPage;
