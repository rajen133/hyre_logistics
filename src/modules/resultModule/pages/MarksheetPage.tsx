import React, { useContext, useRef, useState } from "react";
import { Form, Formik } from "formik";
import { PageTemplate } from "templates";

import { LedgerFormikValue } from "../helpers";
import { LedgerFilterComponent, MarksheetComponent } from "../components";
import { ReportDataContext } from "../context";
import { useReactToPrint } from "react-to-print";
function MarksheetPage() {
  const [isLoading, setLoading] = useState(false);
  const marksheetRef = useRef();
  const [isSubmittedBefore, setSubmittedBefore] = useState(false);
  const {
    report,
    handlers: { generateReportCardHandler },
  } = useContext(ReportDataContext);
  const handlePrint = useReactToPrint({
    content: () => marksheetRef.current,
  });
  const submitHandler = async (values) => {
    setLoading(true);
    await generateReportCardHandler(values);
    setSubmittedBefore(true);
    setLoading(false);
  };
  const hasReportData =
    typeof report === "object" && Object.values(report)?.length > 0;
  return (
    <PageTemplate
      title={"Marksheet"}
      breadcrumb={[
        {
          name: "Result",
        },
      ]}
    >
      <div>
        <Formik
          onSubmit={submitHandler}
          initialValues={{
            showSchoolDetails: false,
          }}
          validationSchema={LedgerFormikValue?.validationSchema}
        >
          {({ values }) => {
            return (
              <Form className={"flex flex-col gap-5"}>
                <LedgerFilterComponent
                  printHandler={hasReportData && handlePrint}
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
                    ref={marksheetRef}
                    style={{
                      width: "210mm",
                      height: "297mm",
                    }}
                    id="marksheet"
                    className={"flex flex-col gap-2"}
                  >
                    {hasReportData &&
                      report?.results &&
                      Object.values(report?.results)?.map((e, key) => (
                        <>
                          <div key={key}>
                            <MarksheetComponent
                              showSchoolDetails={values?.showSchoolDetails}
                              details={report}
                              result={e}
                            />
                          </div>
                          <div className={"page-break"} />
                        </>
                      ))}
                  </div>
                )}
              </Form>
            );
          }}
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default MarksheetPage;
