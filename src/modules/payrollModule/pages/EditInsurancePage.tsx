import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { ParamsStringEnum } from "interfaces";
import { BoxModal, FormSubmitButtonsComponent, MyTextField } from "components";

import { InsuranceContext } from "../context";
import { StaffInsuranceFormik } from "../helpers";
import { usePageQueryHook } from "hooks";
import { AD_BSForm } from "contents";

function EditInsurancePage() {
  const params = useParams<ParamsStringEnum>();

  const isEdit = params.id;

  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler, getListsHandler },
  } = useContext(InsuranceContext);
  const { navigateWithReturnURL, staff_id } = usePageQueryHook();

  useEffect(() => {
    if (isEdit) {
      getDetailsHandler(isEdit);
    }
  }, [isEdit]);

  const submitHandler = async (values: any, actions?: any) => {
    editDetailsHandler(values, actions, {
      onSuccess(payload) {
        getListsHandler({ staff_id });
        navigateWithReturnURL(PageLinks.staff_insurance.list);
      },
    });
  };

  return (
    <BoxModal
      closeHandler={() => navigateWithReturnURL(PageLinks.staff_insurance.list)}
      title={isEdit ? "Edit Insurance" : "Create Insurance"}
    >
      <div className={"flex flex-col gap-5"}>
        <Formik
          enableReinitialize
          initialValues={StaffInsuranceFormik.initialValues(
            isEdit ? details : { staff_id },
          )}
          validationSchema={StaffInsuranceFormik.validationSchema}
          onSubmit={submitHandler}
        >
          <Form className={"flex flex-col gap-5 w-full"}>
            <div className={"grid grid-cols-2 gap-2 items-start mb-10"}>
              <div className={"col-span-2"}>
                <MyTextField
                  name={"insurance_company_name"}
                  label={"Insurance Company Name"}
                  isRequired
                  placeholder={"Eg: Nepal Life Insurance"}
                />
              </div>
              <MyTextField
                name={"policy_no"}
                label={"Policy Number"}
                isRequired
                placeholder={"Eg: PL-10010110"}
              />{" "}
              <MyTextField
                name={"premium_amount"}
                label={"Premium Amount"}
                type={"number"}
                isRequired
                placeholder={"Eg: Rs. 25,000"}
              />
              <AD_BSForm name={"start_date"} label={"Start Date"} isRequired />
              <AD_BSForm name={"till_date"} label={"Till Date"} isRequired />
              <AD_BSForm name={"expired_on"} label={"Expired On"} isRequired />
            </div>
            <FormSubmitButtonsComponent />
          </Form>
        </Formik>
      </div>
    </BoxModal>
  );
}

export default EditInsurancePage;
