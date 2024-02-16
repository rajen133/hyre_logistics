import React, { useContext, useMemo, useState } from "react";

import { PageTemplate } from "templates";
import { Form, Formik } from "formik";
import { GradeGroupFormik } from "utils";
import { GradeGroupFieldInterface } from "interfaces";
import { FilterComponent, FormSubmitButtonsComponent } from "components";

import { StudentContext } from "../context";
import { AssignSubjectFormikValues } from "../helpers";
import {
  AssignOptionalSubjectFormInterface,
  AssignOptionalSubjectRowFormInterface,
} from "../interfaces";
import { AssignOptionalSubjectForm } from "../components";

function AssignOptionalSubjectPage() {
  const [isLoading, setLoading] = useState(false);
  const {
    students,
    handlers: {
      getStudentsHandler,
      assignOptionalSubjectHandler,
      getAssignedOptionalSubjectHandler,
    },
  } = useContext(StudentContext);
  const [selectedQuery, setSelectedQuery] = useState<
    Partial<GradeGroupFieldInterface>
  >({});

  const onFilterHandler = async (values) => {
    setLoading(true);
    const query = GradeGroupFormik.initialValue(values);
    await getStudentsHandler(query);
    setSelectedQuery(query);
    setLoading(false);
  };

  const formInitialValues = useMemo(() => {
    let rowFormikValues: Partial<AssignOptionalSubjectRowFormInterface>[] = [];
    if (students?.length > 0) {
      students?.forEach((e) => {
        rowFormikValues?.push(
          AssignSubjectFormikValues.rowInitialValues({
            ...e,
            subjects: [],
          })
        );
      });
    }
    return AssignSubjectFormikValues.initialValues({
      ...GradeGroupFormik.initialValue(selectedQuery),
      students: rowFormikValues,
    });
  }, [selectedQuery, students]);

  const submitHandler = (formikValues) => {
    let payload: AssignOptionalSubjectFormInterface = { ...formikValues };
    let data = [];
    payload?.students?.forEach((e) => {
      if (e?.subjects?.length < 1) return;
      data.push({
        student_id: e?.id,
        grade_id: payload?.grade_id,
        year_id: payload?.year_id || "",
        ...(payload?.level_id ? { level_id: payload?.level_id } : {}),
        ...(payload?.stream_id ? { stream_id: payload?.stream_id } : {}),
        subjects: e?.subjects,
      });
    });

    assignOptionalSubjectHandler(
      { data },
      {
        onSuccess() {},
      }
    );
  };

  return (
    <PageTemplate
      title={"Assign Optional Subjects"}
      breadcrumb={[
        {
          name: "Student",
        },
      ]}
    >
      <div className={"flex flex-col gap-2"}>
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
            showInLineFilterButton: true,
            hideSubmitValuesInQuery: true,
            onSubmitHandler: onFilterHandler,
          }}
        />

        <Formik
          enableReinitialize
          initialValues={formInitialValues}
          onSubmit={submitHandler}
        >
          {({ values }) => {
            return (
              <Form className={"flex flex-col gap-5"}>
                {isLoading && (
                  <div className={"text-center text-gray-500 text-[14px] mt-5"}>
                    Loading...
                  </div>
                )}
                {!isLoading && values?.students?.length == 0 && (
                  <div className={"text-center text-gray-500 text-[14px] mt-5"}>
                    No Student Records
                  </div>
                )}
                {values?.students?.length > 0 && (
                  <>
                    <AssignOptionalSubjectForm />
                  </>
                )}
              </Form>
            );
          }}
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default AssignOptionalSubjectPage;
