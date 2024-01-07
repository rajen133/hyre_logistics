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

import { EventContext } from "../context";
import { EventFormikValues } from "../helpers";
import { EventForm } from "../components";

function EditEventPage() {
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
    eventsDetails,
    handlers: { editEventHandler, getEventDetailsHandler },
  } = useContext(EventContext);

  const submitHandler = async (values, actions) => {
    let payload: EventInterface = { ...values };
    let activeYear = yearOptions?.find(
      (e) => e?.year_type?.code === YearTypeEnum.ACADEMIC && e?.status == 1
    );
    payload.year_id = activeYear?.id;
    if (payload?.hasOwnProperty("start_time")) {
      if (payload?.start_time?.split(":")?.length <= 2) {
        payload["start_time"] = payload?.start_time + ":00";
      }
      if (payload?.all_day_event === 1) {
        payload.start_time = null;
      }
    }
    if (payload?.hasOwnProperty("end_time")) {
      if (payload?.end_time?.split(":")?.length <= 2) {
        payload["end_time"] = payload?.end_time + ":00";
      }
      if (payload?.all_day_event === 1) {
        payload.end_time = null;
      }
    }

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

    editEventHandler(payload, actions, {
      onSuccess(): any {
        navigate(PageLinks.event.list);
      },
    });
  };
  useEffect(() => {
    (async () => {
      if (editID) {
        setLoadingState(true);
        await getEventDetailsHandler(editID);
        setLoadingState(false);
      }
    })();
  }, [editID]);
  return (
    <PageTemplate
      title={editID ? "Edit Event" : "Create Event"}
      breadcrumb={[
        {
          name: "Event",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={EventFormikValues.initialValues(editID && eventsDetails)}
        validationSchema={EventFormikValues.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <EventForm />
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

export default EditEventPage;
