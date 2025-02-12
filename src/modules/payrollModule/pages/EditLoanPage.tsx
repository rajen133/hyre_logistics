import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { ParamsStringEnum, StaffLoanInterface } from "interfaces";
import {
  BoxModal,
  FormSubmitButtonsComponent,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
} from "components";
import { OptionContext } from "context";
import { AD_BSForm } from "contents";
import { usePageQueryHook } from "hooks";
import { decodeBankOptionsHandler } from "utils";

import { LoanContext } from "../context";
import { StaffLoanFormik } from "../helpers";
import moment from "moment";

function EditLoanPage() {
  const params = useParams<ParamsStringEnum>();

  const isEdit = params.id;
  const { staff_id, navigateWithReturnURL } = usePageQueryHook();
  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler, getListsHandler },
  } = useContext(LoanContext);
  const {
    options: { bankOptions },
  } = useContext(OptionContext);

  useEffect(() => {
    if (isEdit) {
      getDetailsHandler(isEdit);
    }
  }, [isEdit]);

  const submitHandler = async (
    values: Partial<StaffLoanInterface>,
    actions?: any,
  ) => {
    const expiredOn = moment(values?.issued_on)
      .add(values?.payback_time, "month")
      .format("YYYY-MM-DD");
    editDetailsHandler(
      {
        ...values,
        expired_on: expiredOn,
      },
      actions,
      {
        onSuccess(payload) {
          getListsHandler({ staff_id });
          navigateWithReturnURL(PageLinks.staff_loan.list);
        },
      },
    );
  };

  return (
    <BoxModal
      title={isEdit ? "Edit Loan" : "Create Loan"}
      closeHandler={() => {
        navigateWithReturnURL(PageLinks.staff_loan.list);
      }}
    >
      <div className={"flex flex-col gap-5"}>
        <Formik
          enableReinitialize
          initialValues={StaffLoanFormik.initialValues(
            isEdit
              ? details
              : {
                  staff_id,
                },
          )}
          validationSchema={StaffLoanFormik.validationSchema}
          onSubmit={submitHandler}
        >
          <Form className={"flex flex-col gap-5 w-full"}>
            <div className={"grid grid-cols-2 gap-2 items-start"}>
              <div className={"col-span-2"}>
                <MySelectField
                  name={"bank_id"}
                  label={"Bank"}
                  option={{
                    selectOptions: decodeBankOptionsHandler(bankOptions),
                  }}
                  isRequired
                />
              </div>

              <MyTextField
                name={"loan_amount"}
                label={"Loan Amount (Rs.)"}
                type={"number"}
                isRequired
                placeholder={"Eg: Rs.10,100"}
              />
              <MyTextField
                name={"emi_amount"}
                label={"EMI Amount (Rs.)"}
                type={"number"}
                isRequired
                placeholder={"Eg: Rs.1,100"}
              />

              <div className={"col-span-2 grid items-start gap-2 grid-cols-2"}>
                <AD_BSForm
                  name={"issued_on"}
                  label={"Issued Date"}
                  isRequired
                />
                <MyTextField
                  name={"payback_time"}
                  label={"Payback Time (in Month)"}
                  type={"number"}
                  isRequired
                  placeholder={"Eg: 240"}
                />
              </div>
              <div className={"col-span-2"}>
                <MyTextAreaInput
                  name={"purpose_of_loan"}
                  label={"Purpose of loan"}
                  isRequired
                />
              </div>
            </div>

            <FormSubmitButtonsComponent />
          </Form>
        </Formik>
      </div>
    </BoxModal>
  );
}

export default EditLoanPage;
