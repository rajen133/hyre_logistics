import React, { useContext, useMemo, useState } from "react";

import { Form, Formik } from "formik";

import {
  AccessControlAddEnum,
  GradeGroupFormFieldInterface,
  TeachingDetailsInterface,
} from "interfaces";
import { GradeGroupFormik } from "utils";
import { PageTemplate } from "templates";
import { FilterComponent, FormSubmitButtonsComponent } from "components";

import { StaffContext } from "../context";
import { TeachingDetailsForm } from "../components";
import { TeachingDetailsFormikValues } from "../helpers";
import {
  TeachingDetailsFormInterface,
  TeachingDetailsRowFormInterface,
} from "../interface";

function TeachingDetailsPage() {
  const {
    teachingDetails,
    handlers: { editTeachingDetailsHandler, getTeachingDetailsHandler },
  } = useContext(StaffContext);
  const [filterQuery, setFilterQuery] = useState<
    Partial<GradeGroupFormFieldInterface>
  >({});

  const submitHandler = async (formikValues: any, actions: any) => {
    const values: TeachingDetailsFormInterface = { ...formikValues };
    let tempRowData: TeachingDetailsInterface[] = [];
    values?.data?.forEach((e) => {
      e?.subject_id?.forEach((subject_id) => {
        tempRowData.push({
          ...GradeGroupFormik.initialValue(values),
          subject_id: subject_id,
          staff_id: e?.staff_id,
          is_added: AccessControlAddEnum.ADD,
          class_teacher: values?.class_teacher == e?.staff_id ? 1 : 0,
        });
      });
    });
    let removedData: TeachingDetailsInterface[] = [];
    teachingDetails?.forEach((e) => {
      let isFound = tempRowData?.find(
        (_e) => _e?.subject_id == e?.subject_id && _e?.staff_id === e?.staff_id,
      );
      if (!isFound) {
        removedData.push({
          ...GradeGroupFormik.initialValue(values),
          subject_id: e?.subject_id,
          staff_id: e?.staff_id,
          is_added: AccessControlAddEnum.REMOVE,
        });
      }
    });
    const payloadData = [...tempRowData, ...removedData];
    if (payloadData?.length < 1) return;
    editTeachingDetailsHandler(
      {
        data: payloadData,
      },
      actions,
      {
        onSuccess() {},
      },
    );
  };

  const onFilterSubmitHandler = (values: any) => {
    getTeachingDetailsHandler(values?.year_id, {
      ...GradeGroupFormik.initialValue(values),
    });
    setFilterQuery({ ...GradeGroupFormik.initialValue(values) });
  };
  const FormInitialValue: Partial<TeachingDetailsFormInterface> =
    useMemo(() => {
      let class_teacher = "";
      let data: TeachingDetailsRowFormInterface[] = [];
      if (teachingDetails) {
        let obj = {};
        teachingDetails?.forEach((e) => {
          if (e?.class_teacher) {
            class_teacher = e?.staff_id;
          }
          if (obj[e?.staff_id]) {
            if (
              !obj[e?.staff_id]?.subject_id?.some((_e) => _e == e?.subject_id)
            ) {
              obj[e?.staff_id]?.subject_id?.push(e?.subject_id);
            }
          } else {
            obj[e?.staff_id] = {
              staff_id: e?.staff_id,
              subject_id: [e?.subject_id],
            };
          }
        });
        data =
          Object.values(obj)?.length > 0
            ? Object.values(obj)
            : [TeachingDetailsFormikValues.rowsValues()];
      } else {
        data = [TeachingDetailsFormikValues.rowsValues()];
      }

      return {
        ...filterQuery,
        class_teacher,
        data,
      };
    }, [teachingDetails, filterQuery]);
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
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveGradeGroupFilter: true,
            haveYearFilter: true,
          }}
          submitValidation={{
            isYearRequired: true,
            isGradeRequired: true,
          }}
          configuration={{
            inputNumberColumns: 6,
            hideSubmitValuesInQuery: true,
            doSubmitOnChange: true,
            onSubmitHandler: onFilterSubmitHandler,
          }}
        />
        <Formik
          enableReinitialize
          initialValues={TeachingDetailsFormikValues.initialValues(
            FormInitialValue,
          )}
          validationSchema={TeachingDetailsFormikValues.validationSchema}
          onSubmit={submitHandler}
        >
          {({ values }) => {
            return (
              <Form className={"flex flex-col gap-5"}>
                <TeachingDetailsForm />
                {values?.data?.length > 0 &&
                  values?.year_id &&
                  values?.grade_id && <FormSubmitButtonsComponent />}
              </Form>
            );
          }}
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default TeachingDetailsPage;
