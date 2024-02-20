import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import { AppContext } from "context";

import { LedgerFormikValue } from "../helpers";
import { ReportDataContext } from "../context";
import { LedgerComponent } from "../components";

function LedgerPage() {
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    handlers: { generateReportCardHandler },
  } = useContext(ReportDataContext);

  const submitHandler = async (values) => {
    setLoadingState(true);
    await generateReportCardHandler(values);
    setLoadingState(false);
  };

  return (
    <PageTemplate
      title={"Ledger"}
      breadcrumb={[
        {
          name: "Result",
        },
      ]}
    >
      <Formik
        onSubmit={submitHandler}
        initialValues={{
          show_mark_obtained: true,
          show_grade_point: true,
          show_grade: true,
          show_marks_out_of_100: true,
        }}
        validationSchema={LedgerFormikValue?.validationSchema}
      >
        <Form className={"flex flex-col gap-5"}>
          <LedgerComponent />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default LedgerPage;
