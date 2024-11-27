import React, { useContext, useMemo, useState } from "react";

import { Form, Formik } from "formik";

import { AccessControlAddEnum, TeachingDetailsInterface } from "interfaces";
import { GradeGroupFormik } from "utils";
import { PageTemplate } from "templates";
import { FilterComponent, FormSubmitButtonsComponent } from "components";

import { StaffContext } from "../context";
import { StaffTeachingDetailsForm } from "../components";
import { StaffTeachingDetailsFormikValues } from "../helpers";
import {
  StaffTeachingFormInterface,
  StaffTeachingFormDetailsRowInterface,
} from "../interface";

function StaffTeachingDetailsPage() {
  const {
    teachingDetails,
    handlers: { editTeachingDetailsHandler, getTeachingDetailsHandler },
  } = useContext(StaffContext);
  const [filterQuery, setFilterQuery] = useState({
    staff_id: "",
    year_id: "",
  });

  const submitHandler = async (formikValues: any, actions: any) => {
    const values: StaffTeachingFormInterface = { ...formikValues };
    let tempRowData: TeachingDetailsInterface[] = [];
    values?.data?.forEach((e) => {
      e?.subject_id?.forEach((subject_id) => {
        tempRowData.push({
          ...GradeGroupFormik.initialValue(e),
          subject_id: subject_id,
          staff_id: filterQuery?.staff_id,
          is_added: AccessControlAddEnum.ADD,
        });
      });
    });
    let removedData: TeachingDetailsInterface[] = [];
    teachingDetails?.forEach((e) => {
      let isFound = tempRowData?.find(
        (_e) =>
          _e?.subject_id == e?.subject_id &&
          _e?.grade_id === e?.grade_id &&
          _e?.section_id == e?.section_id &&
          _e?.stream_id == e?.stream_id &&
          _e?.level_id == e?.level_id,
      );
      if (!isFound) {
        removedData.push({
          ...GradeGroupFormik.initialValue(e),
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
    setFilterQuery({
      staff_id: values?.staff_id,
      year_id: values?.year_id,
    });
    getTeachingDetailsHandler(values?.year_id, {
      staff_id: values?.staff_id,
    });
  };
  const FormInitialValue: Partial<StaffTeachingFormInterface> = useMemo(() => {
    if (!filterQuery?.year_id || !filterQuery?.staff_id) return { data: [] };
    let data: Partial<StaffTeachingFormDetailsRowInterface>[] = [];
    if (!teachingDetails || teachingDetails?.length < 1) {
      data.push({ year_id: filterQuery?.year_id, subject_id: [] });
      return {
        data: data,
      };
    }
    teachingDetails?.forEach((e) => {
      let dataIndex = (() => {
        return data.findIndex(
          (d) =>
            d?.grade_id == e?.grade_id &&
            d?.section_id == e?.section_id &&
            d?.stream_id == e?.stream_id &&
            d?.level_id == e?.level_id,
        );
      })();
      if (dataIndex > -1) {
        if (
          !data[dataIndex].subject_id.some(
            (subject) => subject == e?.subject_id,
          )
        ) {
          data[dataIndex].subject_id.push(e?.subject_id);
        }
      } else {
        data.push({
          subject_id: [e?.subject_id],
          level_id: e?.level_id,
          stream_id: e?.stream_id,
          year_id: e?.year_id || filterQuery?.year_id,
          grade_id: e?.grade_id,
          section_id: e?.section_id,
        });
      }
    });
    return {
      data: data,
    };
  }, [teachingDetails, filterQuery]);
  return (
    <PageTemplate
      title={"Staff Teaching Details"}
      breadcrumb={[
        {
          name: "Staff",
        },
        {
          name: "Staff Teaching Details",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveYearFilter: true,
            haveStaffFilter: true,
          }}
          submitValidation={{
            isYearRequired: true,
            isStaffRequired: true,
          }}
          configuration={{
            inputNumberColumns: 4,
            hideSubmitValuesInQuery: true,
            doSubmitOnChange: true,
            onSubmitHandler: onFilterSubmitHandler,
          }}
        />
        <Formik
          enableReinitialize
          initialValues={StaffTeachingDetailsFormikValues.initialValues(
            FormInitialValue,
          )}
          validationSchema={StaffTeachingDetailsFormikValues.validationSchema}
          onSubmit={submitHandler}
        >
          {({ values }) => {
            return (
              <Form className={"flex flex-col gap-5"}>
                {filterQuery?.staff_id && filterQuery?.year_id && (
                  <StaffTeachingDetailsForm year_id={filterQuery?.year_id} />
                )}
                {values?.data?.length > 0 &&
                  filterQuery?.staff_id &&
                  filterQuery?.year_id && <FormSubmitButtonsComponent />}
              </Form>
            );
          }}
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default StaffTeachingDetailsPage;
