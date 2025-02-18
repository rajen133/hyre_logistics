import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";
import { GradeRoutineInterface } from "interfaces";

import { RoutineFormikValue } from "../helpers";
import { RoutineContext } from "context";
import { EditRoutineForm } from "../components";
import { RoutineActivityTypeEnum, RoutineFormInterface } from "../interfaces";
import { formatTimeHandler } from "utils";
import { PageLinks } from "routes";

function EditRoutinePage() {
  const {
    handlers: { editDetailsHandler },
  } = useContext(RoutineContext);

  const submitHandler = async (values: Partial<RoutineFormInterface>) => {
    const payload: GradeRoutineInterface[] = [];

    values?.data?.forEach((data) => {
      data.activities.forEach((activity) => {
        payload.push({
          day: data.day,
          year_id: values?.year_id,
          grade_id: values?.grade_id,
          section_id: values?.section_id,
          assigned_to: activity?.assigned_to,
          end_time: formatTimeHandler(activity?.end_time),
          start_time: formatTimeHandler(activity?.start_time),
          ...(activity?.type === RoutineActivityTypeEnum.ACTIVITY
            ? {
                label: activity?.label,
              }
            : {
                subject_id: activity?.subject_id,
              }),
        });
      });
    });

    editDetailsHandler({ routines: payload }, null, {
      onSuccess(): any {},
    });
  };

  return (
    <PageTemplate
      title={"Setup Grade Routine"}
      breadcrumb={[
        {
          name: "Routine",
        },
      ]}
      haveBackPath={{
        path: PageLinks.routine.grade_routine,
        name: "Back",
      }}
    >
      <Formik
        enableReinitialize
        initialValues={RoutineFormikValue.initialValues()}
        validationSchema={RoutineFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ values }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <EditRoutineForm />
              {values?.data?.length > 0 && <FormSubmitButtonsComponent />}
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditRoutinePage;
