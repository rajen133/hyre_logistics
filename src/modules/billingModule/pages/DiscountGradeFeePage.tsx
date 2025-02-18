import React, { useContext, useState } from "react";

import {
  DiscountAmountTypeEnum,
  GradeGroupFormFieldInterface,
  StudentInterface,
} from "interfaces";
import { Form, Formik, FormikBag } from "formik";
import { GradeGroupFormik } from "utils";
import { PageTemplate } from "templates";

import { DiscountFeeContext } from "../context";
import { StudentDiscountFormik } from "../helpers";
import { StudentDiscountFormInterface } from "../interfaces";
import { DiscountGradeForm } from "../components";
import { AppContext } from "context";
import { SelectStudentContent } from "contents";

function DiscountGradeFeePage() {
  const [selectedStudentDetails, setSelectedStudentDetails] =
    useState<Partial<StudentInterface>>();
  const [gradeDetails, setGradeDetails] =
    useState<Partial<GradeGroupFormFieldInterface>>();
  const {
    state: { fiscalActiveYear },
  } = useContext(AppContext);
  const { studentDiscountHandler } = useContext(DiscountFeeContext);
  const onSubmitHandler = async (values: any, props: FormikBag<any, any>) => {
    props?.setSubmitting(true);
    let temp_payload: StudentDiscountFormInterface = { ...values };
    let payload = [];
    temp_payload?.discountable_fees?.forEach((e) => {
      if (e?.discount > 0 && e?.discount_mode) {
        payload?.push({
          year_id: temp_payload?.year_id,
          grade_id: temp_payload?.grade_id,
          fee_category_id: e?.fee_category_id,
          student_id: temp_payload?.student_id,
          amount: e?.amount,
          discount_type: DiscountAmountTypeEnum.AMOUNT,
          discount_mode: e?.discount_mode,
          month: String(e?.month),
        });
      }
    });
    await studentDiscountHandler(
      { data: payload },
      {
        onSuccess(payload) {
          props?.setFieldValue("discountable_fees", []);
        },
      },
    );
    props?.setSubmitting(false);
  };
  return (
    <PageTemplate
      title={"Student Discount"}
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
                Apply Student Discount | {selectedStudentDetails?.first_name}{" "}
                {selectedStudentDetails?.last_name}
              </span>
              <Formik
                enableReinitialize
                initialValues={StudentDiscountFormik.initialValues({
                  student_id: selectedStudentDetails?.id,
                  ...GradeGroupFormik.initialValue(gradeDetails),
                  year_id: fiscalActiveYear,
                })}
                validationSchema={StudentDiscountFormik?.validationSchema}
                onSubmit={onSubmitHandler}
              >
                <Form className={"h-full overflow-y-scroll hideScroll"}>
                  <DiscountGradeForm />
                </Form>
              </Formik>
            </div>
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

export default DiscountGradeFeePage;
