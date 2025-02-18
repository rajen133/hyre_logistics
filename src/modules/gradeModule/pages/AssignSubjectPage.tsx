import React, { useContext, useMemo, useState } from "react";

import { Form, Formik } from "formik";

import { AppContext } from "context";
import { useOptionHook } from "hooks";
import { GradeGroupFormik } from "utils";
import { PageTemplate } from "templates";
import { GradeGroupFormFieldInterface } from "interfaces";
import { FilterComponent, FormSubmitButtonsComponent } from "components";

import { GradeContext } from "../context";
import { AssignSubjectForm } from "../components";
import { AssignSubjectFormikValue } from "../helpers";
import { AssignSubjectPayloadInterface } from "../interfaces";

function AssignSubjectPage() {
  const {
    handlers: { setSuccessState, setLoadingState },
  } = useContext(AppContext);
  const {
    handlers: { assignSubjectHandler },
  } = useContext(GradeContext);
  const { gradeSubjectOptions, getGradeSubjectsByYear } = useOptionHook();
  const [selectedGradeGroup, setSelectedGradeGroup] = useState<
    Partial<GradeGroupFormFieldInterface>
  >({});
  const [rerenderForm, setRerenderForm] = useState(false);
  const submitHandler = async (
    values: AssignSubjectPayloadInterface,
    actions,
  ) => {
    assignSubjectHandler(values, actions, {
      onSuccess(payload) {
        setSuccessState(true, "Subject assigned successfully");
      },
    });
  };
  const onFilterSubmit = async (values: any) => {
    setLoadingState(true);
    setSelectedGradeGroup(GradeGroupFormik.initialValue(values));
    await getGradeSubjectsByYear(values?.grade_id, values?.year_id, {
      stream_id: values?.stream_id,
      level_id: values?.level_id,
    });
    setRerenderForm((e) => !e);
    setLoadingState(false);
  };
  const initialValues = useMemo(() => {
    return AssignSubjectFormikValue?.initialValues({
      ...selectedGradeGroup,
      subjects: gradeSubjectOptions || [],
    });
  }, [rerenderForm]);

  return (
    <PageTemplate
      title={"Assign Subjects"}
      breadcrumb={[
        {
          name: "Grade",
        },
      ]}
    >
      <FilterComponent
        inputFields={{
          haveYearFilter: true,
          haveGradeGroupFilter: true,
          hideSectionFilter: true,
        }}
        submitValidation={{
          isYearRequired: true,
          isGradeRequired: true,
        }}
        configuration={{
          hideSubmitValuesInQuery: true,
          inputNumberColumns: 5,
          doSubmitOnChange: true,
          onSubmitHandler: onFilterSubmit,
        }}
      />
      {selectedGradeGroup?.year_id && selectedGradeGroup?.grade_id && (
        <Formik
          enableReinitialize={true}
          initialValues={initialValues}
          validationSchema={AssignSubjectFormikValue.validationSchema}
          onSubmit={submitHandler}
        >
          <Form className={"flex flex-col gap-5 mt-2"}>
            <AssignSubjectForm />
            <FormSubmitButtonsComponent />
          </Form>
        </Formik>
      )}
    </PageTemplate>
  );
}

export default AssignSubjectPage;
