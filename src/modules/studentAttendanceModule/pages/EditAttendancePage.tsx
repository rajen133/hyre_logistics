import React, { useContext, useEffect, useState } from "react";

import moment from "moment";
import { AppContext } from "context";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";
import { Form, Formik, useFormikContext } from "formik";

import { DataContext } from "../context";
import { StudentAttendanceFormik } from "../helpers";
import { StudentAttendanceFormInterface } from "../interface";
import { AttendanceFilterForm, AttendanceForm } from "../components";

function EditAttendancePage() {
  const {
    handlers: { editDetailsHandler },
  } = useContext(DataContext);
  const {
    state: { activeYear },
  } = useContext(AppContext);
  const submitHandler = async (formikValues, actions) => {
    let values: StudentAttendanceFormInterface = { ...formikValues };
    const payload = {
      grade_id: values?.grade_id,
      year_id: values?.year_id,
      section_id: values?.section_id,
      subject_id: values?.subject_id,
      level_id: values?.level_id,
      stream_id: values?.stream_id,
      attendances: values?.attendances?.map((e) => {
        return {
          student_id: e?.student_id,
          date: moment(values?.date).format("YYYY-MM-DD"),
          status: e?.status || 0,
          remarks: e?.remarks,
        };
      }),
    };
    editDetailsHandler(payload, actions, {
      onSuccess(payload): any {},
    });
  };
  return (
    <PageTemplate
      title={"Attendance"}
      breadcrumb={[
        {
          name: "Student Attendance",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={StudentAttendanceFormik?.initialValues({
          year_id: activeYear,
        })}
        validationSchema={StudentAttendanceFormik.validationSchema}
        onSubmit={submitHandler}
      >
        <AttendanceFromWrapper />
      </Formik>
    </PageTemplate>
  );
}

const AttendanceFromWrapper = () => {
  const { isSubmitting, setFieldValue } = useFormikContext();
  const { isDetailsLoading, details, students } = useContext(DataContext);
  const [isFilterExecuted, setFilterExecuted] = useState(false);
  useEffect(() => {
    (async () => {
      // previous student attendance
      let values = students?.map((e) => {
        const studentAttendance = details?.find(
          (_e) => _e?.student_id === e?.id
        );
        return {
          student_id: e?.id,
          remarks: studentAttendance?.remarks || "",
          status: studentAttendance?.status || 0,
          fullName: `${e?.first_name || ""} ${e?.middle_name || ""} ${
            e?.last_name || ""
          }`,
          roll: e?.roll_no,
        };
      });
      await setFieldValue("attendances", values);
    })();
  }, [students, details]);
  return (
    <Form className={"flex flex-col gap-5 "}>
      <AttendanceFilterForm setFilterExecuted={setFilterExecuted} />
      {isDetailsLoading && (
        <div className={"text-center text-gray-300 text-[14px]"}>
          Please wait...
        </div>
      )}
      {!isDetailsLoading &&
        details?.length < 1 &&
        students?.length < 1 &&
        isFilterExecuted && (
          <div className={"text-center text-gray-300 text-[14px]"}>
            No student found
          </div>
        )}
      {!isDetailsLoading && (details?.length > 0 || students?.length > 0) && (
        <>
          <AttendanceForm />
          <FormSubmitButtonsComponent
            submitButton={{
              isLoading: isSubmitting,
            }}
          />
        </>
      )}
    </Form>
  );
};

export default EditAttendancePage;
