import React, { useContext } from "react";

import { Form, Formik } from "formik";

import { PageLinks } from "routes";
import { YearTypeEnum } from "interfaces";
import {
  BoxModal,
  FormSubmitButtonsComponent,
  MySelectField,
} from "components";

import { AppContext, OptionContext } from "context";
import { usePageQueryHook } from "hooks";
import { decodeYearOptionsHandler, getFiscalMonthOptionHandler } from "utils";

import { SalaryContext } from "../context";
import { PayslipFormik } from "../helpers";
import { PayslipContext } from "../context/PayslipContext";

function GeneratePaySlipPage() {
  const {
    state: { fiscalActiveYear },
  } = useContext(AppContext);
  const {
    handlers: { editDetailsHandler },
  } = useContext(PayslipContext);
  const {
    options: { yearOptions },
  } = useContext(OptionContext);
  const { staff_id, navigateWithReturnURL } = usePageQueryHook();

  const submitHandler = async (values: any, actions?: any) => {
    values.month = String(values.month);
    editDetailsHandler(values, actions, {
      onSuccess() {
        navigateWithReturnURL(PageLinks.staff_payslip.list);
      },
    });
  };

  return (
    <BoxModal
      title={"Generate Payslip"}
      closeHandler={() => navigateWithReturnURL(PageLinks.staff_payslip.list)}
    >
      <div className={"flex flex-col gap-5"}>
        <Formik
          enableReinitialize
          initialValues={PayslipFormik.initialValues({
            // staff_id: staff_id,
            year_id: fiscalActiveYear,
          })}
          validationSchema={PayslipFormik.validationSchema}
          onSubmit={submitHandler}
        >
          <Form className={"flex flex-col gap-5 w-full"}>
            <div className={"grid grid-cols-2 gap-2 items-start"}>
              <MySelectField
                name={"year_id"}
                isRequired
                label={"Fiscal Year"}
                option={{
                  selectOptions: decodeYearOptionsHandler(
                    yearOptions,
                    YearTypeEnum.FISCAL,
                  ),
                }}
              />
              <MySelectField
                name={"month"}
                isRequired
                label={"Fiscal Month"}
                option={{
                  selectOptions: getFiscalMonthOptionHandler(),
                }}
              />
            </div>{" "}
            <FormSubmitButtonsComponent />
          </Form>
        </Formik>
      </div>
    </BoxModal>
  );
}

export default GeneratePaySlipPage;
