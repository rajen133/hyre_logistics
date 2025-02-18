import React, { useContext, useState } from "react";

import {
  GradeGroupFormFieldInterface,
  PaymentInterface,
  StudentInterface,
} from "interfaces";
import { Form, Formik, FormikBag } from "formik";
import { GradeGroupFormik } from "utils";
import { SelectStudentContent } from "contents";
import { PageTemplate } from "templates";
import { AppContext } from "context";

import { PaymentContext } from "../context";
import { InvoicePaymentFormik } from "../helpers";
import { InvoicePaymentForm } from "../components";
import { PaymentBillModel } from "../models";

function InvoicePaymentPage() {
  const [selectedStudentDetails, setSelectedStudentDetails] =
    useState<Partial<StudentInterface>>();
  const [gradeDetails, setGradeDetails] =
    useState<Partial<GradeGroupFormFieldInterface>>();
  const {
    state: { fiscalActiveYear },
  } = useContext(AppContext);
  const { paymentHandler } = useContext(PaymentContext);
  const [selectedPayment, setPaymentDetails] = useState<PaymentInterface>(null);
  const onSubmitHandler = async (values: any, props: FormikBag<any, any>) => {
    const tempPayload: PaymentInterface = { ...values };
    const payload = {
      type: tempPayload?.type,
      ...GradeGroupFormik.initialValue(tempPayload, true),
      invoice_no: tempPayload?.invoice_no,
      student_id: tempPayload?.student_id,
      amount: tempPayload?.amount,
      month: String(tempPayload?.month),
      paid_by: {
        name: tempPayload?.paid_by?.name,
        contact_number: tempPayload?.paid_by?.contact_number,
        payment_method: tempPayload?.paid_by?.payment_method,
        ...(tempPayload?.paid_by?.bank_id
          ? { bank_id: tempPayload?.paid_by?.bank_id }
          : {}),
        ...(tempPayload?.paid_by?.ref_number
          ? { ref_number: tempPayload?.paid_by?.ref_number }
          : {}),
        ...(tempPayload?.paid_by?.remarks
          ? { remarks: tempPayload?.paid_by?.remarks }
          : {}),
      },
    };
    await paymentHandler(payload, {
      onSuccess(payload) {
        setPaymentDetails(payload?.data);
        props?.resetForm({});
        props?.setSubmitting(false);
      },
    });
  };
  return (
    <PageTemplate
      title={"Invoice Payment"}
      transparentBg
      breadcrumb={[
        {
          name: "Bill",
        },
      ]}
    >
      <div className={"grid grid-cols-5 h-full gap-2"}>
        <div
          className={"bg-white h-full overflow-y-scroll shadow-sm hideScroll"}
        >
          <SelectStudentContent
            onStudentSelectHandler={(
              student_id,
              grade_details,
              selectedStudentDetails,
            ) => {
              setSelectedStudentDetails(selectedStudentDetails);
              setGradeDetails(grade_details);
            }}
          />
        </div>
        {selectedStudentDetails?.id && (
          <div
            className={
              "col-span-4 bg-white w-full h-full p-4 overflow-y-scroll hideScroll"
            }
          >
            <div
              className={
                "flex flex-col gap-5 h-full overflow-y-scroll hideScroll"
              }
            >
              <span className={"font-displaySemiBold"}>
                Invoice Payment | {selectedStudentDetails?.first_name}{" "}
                {selectedStudentDetails?.last_name}
              </span>
              <Formik
                enableReinitialize
                initialValues={InvoicePaymentFormik.initialValues({
                  student_id: selectedStudentDetails?.id,
                  ...GradeGroupFormik.initialValue(gradeDetails),
                  year_id: fiscalActiveYear,
                })}
                validationSchema={InvoicePaymentFormik?.validationSchema}
                onSubmit={onSubmitHandler}
              >
                <Form className={"h-full overflow-y-scroll hideScroll"}>
                  <InvoicePaymentForm />
                  {selectedPayment && (
                    <PaymentBillModel
                      paymentDetails={selectedPayment}
                      closeHandler={() => setPaymentDetails(null)}
                    />
                  )}
                </Form>
              </Formik>
            </div>
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

export default InvoicePaymentPage;
