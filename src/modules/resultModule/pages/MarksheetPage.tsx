import React, { useContext, useState } from "react";
import { Form, Formik } from "formik";
import { PageTemplate } from "templates";

import { LedgerFormikValue } from "../helpers";
import { LedgerFilterComponent, MarksheetComponent } from "../components";
import { ReportDataContext } from "../context";
function MarksheetPage() {
  const [isLoading, setLoading] = useState(false);
  const [isSubmittedBefore, setSubmittedBefore] = useState(false);
  const {
    report,
    handlers: { generateReportCardHandler },
  } = useContext(ReportDataContext);
  const submitHandler = async (values) => {
    setLoading(true);
    generateReportCardHandler(values);
    setSubmittedBefore(true);
    setLoading(false);
  };

  const PrintMarkSheet = () => {
    let printContents = document.getElementById("marksheet").innerHTML;
    let originalContents = document.body.innerHTML;
    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
  };

  const hasReportData =
    typeof report === "object" && Object.values(report)?.length > 0;
  return (
    <PageTemplate
      title={"Ledger"}
      breadcrumb={[
        {
          name: "Result",
        },
      ]}
    >
      <div>
        <Formik
          onSubmit={submitHandler}
          initialValues={LedgerFormikValue?.initialValues()}
          validationSchema={LedgerFormikValue?.validationSchema}
        >
          <Form>
            <LedgerFilterComponent
              printHandler={hasReportData && PrintMarkSheet}
            />
            {isLoading ? (
              <div className={"text-center mt-5 text-gray-500"}>
                Please wait...
              </div>
            ) : isSubmittedBefore && !hasReportData ? (
              <div className={"text-center mt-5 text-gray-500"}>
                Reports Not found
              </div>
            ) : (
              <div
                style={{
                  width: "200mm",
                }}
                id="marksheet"
                className={"flex flex-col"}
              >
                {hasReportData &&
                  report?.results &&
                  Object.values(report?.results)?.map((e, key) => (
                    <div
                      key={key}
                      style={{
                        minHeight: "287mm",
                      }}
                    >
                      <MarksheetComponent details={report} result={e} />
                    </div>
                  ))}
              </div>
            )}
          </Form>
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default MarksheetPage;
