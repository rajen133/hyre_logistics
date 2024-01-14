import React, { useContext } from "react";

import { Form, Formik } from "formik";

import { PageTemplate } from "templates";
import {
  AccessControlAddEnum,
  QueryStringEnum,
  TeachingDetailsInterface,
} from "interfaces";
import { FormSubmitButtonsComponent } from "components";

import { StaffContext } from "../context";
import { TeachingDetailsForm } from "../components";
import { TeachingDetailsFormikValues } from "../helpers";
import { TeachingDetailsFormInterface } from "../interface";
import { AppContext } from "context";
import { useSearchParams } from "react-router-dom";

function TeachingDetailsPage() {
  const [query] = useSearchParams();
  const staffID = query?.get(QueryStringEnum.STAFF_ID);
  const {
    state: { activeYear },
  } = useContext(AppContext);
  const {
    teachingDetails,
    handlers: { editTeachingDetailsHandler },
  } = useContext(StaffContext);

  const submitHandler = async (
    values: TeachingDetailsFormInterface,
    actions
  ) => {
    let payload = {
      year_id: values?.year_id,
      staff_id: values?.staff_id,
      data: [],
    };
    let tempRowData: TeachingDetailsInterface[] = [];
    values?.data?.forEach((e) => {
      e?.subject_id?.forEach((subject_id) => {
        e?.section_id?.forEach((section_id) => {
          tempRowData.push({
            grade_id: e?.grade_id,
            section_id: section_id,
            subject_id: subject_id,
            is_added: AccessControlAddEnum.ADD,
          });
        });
      });
    });
    let removedData: TeachingDetailsInterface[] = [];
    teachingDetails?.forEach((e) => {
      let isFound = tempRowData?.find(
        (_e) =>
          _e?.subject_id == e?.subject_id &&
          _e?.grade_id === e?.grade_id &&
          e?.section_id === _e?.section_id
      );
      if (!isFound) {
        removedData.push({
          ...e,
          is_added: AccessControlAddEnum.REMOVE,
        });
      }
    });
    payload.data = [...tempRowData, ...removedData];
    editTeachingDetailsHandler(payload, actions, {
      onSuccess(): any {},
    });
  };

  return (
    <PageTemplate
      title={"Teaching Details"}
      breadcrumb={[
        {
          name: "Staff",
        },
        {
          name: "Teaching Details",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={TeachingDetailsFormikValues.initialValues({
          year_id: activeYear,
          staff_id: staffID,
        })}
        validationSchema={TeachingDetailsFormikValues.validationSchema}
        onSubmit={submitHandler}
      >
        {({ values }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <TeachingDetailsForm />
              {values?.data?.length > 0 &&
                values?.year_id &&
                values?.staff_id && <FormSubmitButtonsComponent />}
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default TeachingDetailsPage;
