import React, { useContext, useMemo, useRef, useState } from "react";
import { Form, Formik } from "formik";
import { PageTemplate } from "templates";

import { LedgerFormikValue } from "../helpers";
import { LedgerFilterComponent, MarksheetComponent } from "../components";
import { ReportDataContext } from "../context";
import { useReactToPrint } from "react-to-print";
import { useAuthorizationHook } from "hooks";
import { RoleTypeEnum } from "interfaces";
import { AppContext } from "context";
import { GradeGroupFormik } from "utils";

function MarksheetPage() {
  const [isLoading, setLoading] = useState(false);
  const marksheetRef = useRef();
  const [isSubmittedBefore, setSubmittedBefore] = useState(false);
  const {
    report,
    handlers: { generateReportCardHandler },
  } = useContext(ReportDataContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { checkRoleType } = useAuthorizationHook();
  const isStudentRole = checkRoleType(RoleTypeEnum.STUDENT);
  const handlePrint = useReactToPrint({
    content: () => marksheetRef.current,
  });
  const submitHandler = async (values) => {
    setLoading(true);
    await generateReportCardHandler({
      ...GradeGroupFormik.initialValue(values),
      exam_id: values?.exam_id,
    });
    setSubmittedBefore(true);
    setLoading(false);
  };
  const hasReportData =
    typeof report === "object" &&
    Object.keys(report?.results || {}).length > 0 &&
    isSubmittedBefore;
  const formInitialValues = useMemo(() => {
    if (!isStudentRole) return {};
    const currentGradeDetails = profileDetails?.entity?.current_grade_details;
    return GradeGroupFormik.initialValue(
      {
        year_id: currentGradeDetails?.year_id,
        grade_id: currentGradeDetails?.grade_id,
        level_id: currentGradeDetails?.level_id,
        section_id: currentGradeDetails?.section_id,
        stream_id: currentGradeDetails?.stream_id,
      },
      true,
    );
  }, [isStudentRole]);
  return (
    <PageTemplate
      title={"Grade-Sheet"}
      breadcrumb={[
        {
          name: "Result",
        },
      ]}
    >
      <div>
        <Formik
          onSubmit={submitHandler}
          enableReinitialize
          initialValues={{
            showSchoolDetails: true,
            ...formInitialValues,
          }}
          validationSchema={LedgerFormikValue?.validationSchema}
        >
          {({ values }) => {
            return (
              <Form className={"flex flex-col gap-5"}>
                <LedgerFilterComponent
                  setSubmitHandler={setSubmittedBefore}
                  hideSchoolDetails={isStudentRole}
                  printHandler={hasReportData && handlePrint}
                />
                {isLoading ? (
                  <div className={"text-center mt-5 text-gray-500"}>
                    Please wait...
                  </div>
                ) : !hasReportData ? (
                  <div className={"text-center mt-5 text-gray-500"}>
                    {values?.exam_id && isSubmittedBefore
                      ? "The result is not published yet, please contact the administration for more information."
                      : ""}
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
                        <div key={key}>
                          <div>
                            <MarksheetComponent
                              showSchoolDetails={values?.showSchoolDetails}
                              details={report}
                              result={e}
                            />
                          </div>
                          <div className={"page-break"} />
                        </div>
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
