import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useSearchParams } from "react-router-dom";

import { PageTemplate } from "templates";
import { AppContext, OptionContext } from "context";
import { FormSubmitButtonsComponent } from "components";
import { ParamsStringEnum, QueryStringEnum } from "interfaces";

import { GradeContext } from "../context";
import { AssignSubjectForm } from "../components";
import { AssignSubjectFormikValue } from "../helpers";
import { AssignSubjectPayloadInterface } from "../interfaces";

function AssignSubjectPage() {
  const {
    handlers: { setLoadingState, setErrorState },
  } = useContext(AppContext);
  const [query] = useSearchParams();
  const gradeId = query.get(QueryStringEnum.GRADE_ID);
  const {
    handlers: {
      getSubjectOptionsHandler,
      getGradeOptionsHandler,
      getYearOptionsHandler,
    },
  } = useContext(OptionContext);
  const {
    handlers: { assignSubjectHandler },
  } = useContext(GradeContext);
  useEffect(() => {
    (async () => {
      setLoadingState(true);
      await getSubjectOptionsHandler();
      await getGradeOptionsHandler();
      await getYearOptionsHandler();
      setLoadingState(false);
    })();
  }, []);
  const submitHandler = async (
    values: AssignSubjectPayloadInterface,
    actions
  ) => {
    if (values?.subjects?.length < 1) {
      setErrorState(true, "Should have at least one subject");
      return;
    }
    assignSubjectHandler(values, actions, {
      onSuccess(payload) {
        actions?.resetForm({
          values: {
            year_id: "",
            subjects: [AssignSubjectFormikValue.subjectsInitialValues()],
          },
        });
      },
    });
  };
  return (
    <PageTemplate
      title={"Assign Subjects"}
      breadcrumb={[
        {
          name: "Grade",
        },
      ]}
    >
      <Formik
        initialValues={AssignSubjectFormikValue.initialValues({
          grade_id: gradeId,
        })}
        validationSchema={AssignSubjectFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <AssignSubjectForm />
              <FormSubmitButtonsComponent
                submitButton={{
                  isLoading: isSubmitting,
                }}
              />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default AssignSubjectPage;
