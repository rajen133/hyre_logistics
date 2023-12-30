import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext, OptionContext } from "context";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";
import {
  EventInterface,
  EventTargetEnum,
  ParamsStringEnum,
  YearTypeEnum,
} from "interfaces";

import { NoticeContext } from "../context";
import { NoticeFormikValues } from "../helpers";
import { NoticeForm } from "../components";

function EditNoticePage() {
  const params = useParams<ParamsStringEnum>();
  const editID = params?.id;
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    options: { yearOptions },
  } = useContext(OptionContext);
  const {
    noticeDetails,
    handlers: { editNoticeHandler, getNoticeDetailsHandler },
  } = useContext(NoticeContext);

  const submitHandler = async (values, actions) => {
    let payload: EventInterface = { ...values };
    let activeYear = yearOptions?.find(
      (e) => e?.year_type?.code === YearTypeEnum.ACADEMIC && e?.status == 1
    );
    payload.year_id = activeYear?.id;
    if (payload?.hasOwnProperty("grade_id")) {
      delete payload["grade_id"];
    }
    if (payload?.target !== EventTargetEnum.STUDENTS) {
      if (payload?.hasOwnProperty("grade_id")) {
        delete payload["grade_id"];
      }
      if (payload?.hasOwnProperty("section_id")) {
        delete payload["section_id"];
      }
    }

    editNoticeHandler(payload, actions, {
      onSuccess(): any {
        navigate(PageLinks.notice.list);
      },
    });
  };
  useEffect(() => {
    (async () => {
      if (editID) {
        setLoadingState(true);
        await getNoticeDetailsHandler(editID);
        setLoadingState(false);
      }
    })();
  }, [editID]);
  return (
    <PageTemplate
      title={editID ? "Edit Notice" : "Create Notice"}
      breadcrumb={[
        {
          name: "Notice",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={NoticeFormikValues.initialValues(
          editID && noticeDetails
        )}
        validationSchema={NoticeFormikValues.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-3"}>
              <NoticeForm />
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

export default EditNoticePage;
