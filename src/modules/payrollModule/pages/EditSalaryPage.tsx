import React, { useContext, useEffect, useMemo } from "react";

import { Form, Formik, useFormikContext } from "formik";
import { useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { ParamsStringEnum, StaffSalaryInterface } from "interfaces";
import {
  BoxModal,
  FormSubmitButtonsComponent,
  MySelectField,
  MyTextField,
} from "components";

import { AppContext, OptionContext } from "context";
import { usePageQueryHook } from "hooks";
import {
  decodeFiscalYearOptionsHandler,
  decodeSalaryTopicOptionsHandler,
  getFiscalMonthOptionHandler,
} from "utils";

import { SalaryContext } from "../context";
import { StaffSalaryFormik } from "../helpers";

function EditSalaryPage() {
  const params = useParams<ParamsStringEnum>();

  const isEdit = params.id;
  const {
    state: { fiscalActiveYear },
  } = useContext(AppContext);
  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler, getListsHandler },
  } = useContext(SalaryContext);

  const { staff_id, navigateWithReturnURL } = usePageQueryHook();

  useEffect(() => {
    if (isEdit) {
      getDetailsHandler(isEdit);
    }
  }, [isEdit]);

  const submitHandler = async (values: any, actions?: any) => {
    values.month = String(values.month);
    editDetailsHandler(values, actions, {
      onSuccess() {
        getListsHandler({ staff_id });
        navigateWithReturnURL(PageLinks.staff_salary.list);
      },
    });
  };

  return (
    <BoxModal
      title={isEdit ? "Edit Salary" : "Add Salary"}
      closeHandler={() => navigateWithReturnURL(PageLinks.staff_salary.list)}
    >
      <div className={"flex flex-col gap-5"}>
        <Formik
          enableReinitialize
          initialValues={StaffSalaryFormik.initialValues(
            isEdit
              ? details
              : {
                  staff_id: staff_id,
                  year_id: fiscalActiveYear,
                },
          )}
          validationSchema={StaffSalaryFormik.validationSchema}
          onSubmit={submitHandler}
        >
          <SalaryForm />
        </Formik>
      </div>
    </BoxModal>
  );
}

const SalaryForm = () => {
  const { values, setFieldValue } = useFormikContext<StaffSalaryInterface>();

  const {
    options: { salaryTopicOptions, fiscalYearOptions },
    optionObjects: { salaryTopicOptionsObject },
  } = useContext(OptionContext);
  const salaryTopicDetails = useMemo(() => {
    return salaryTopicOptionsObject?.[values?.salary_topic_id];
  }, [values?.salary_topic_id]);
  useEffect(() => {
    (async () => {
      if (values?.salary_topic_id) {
        if (salaryTopicDetails?.is_recurring) {
          await setFieldValue("month", "");
        }
      }
    })();
  }, [values?.salary_topic_id]);

  return (
    <Form className={"flex flex-col gap-5 w-full"}>
      <div className={"grid grid-cols-2 gap-2 items-start"}>
        <MySelectField
          name={"year_id"}
          isRequired
          label={"Fiscal Year"}
          option={{
            selectOptions: decodeFiscalYearOptionsHandler(fiscalYearOptions),
          }}
        />
        <MySelectField
          name={"month"}
          label={"Fiscal Month"}
          disabled={salaryTopicDetails?.is_recurring}
          option={{
            selectOptions: getFiscalMonthOptionHandler(),
          }}
        />
      </div>{" "}
      <div className={"grid grid-cols-2 gap-2 items-start"}>
        <MySelectField
          name={"salary_topic_id"}
          isRequired
          label={"Salary Topic"}
          option={{
            selectOptions: decodeSalaryTopicOptionsHandler(salaryTopicOptions),
          }}
        />
        <MyTextField
          type={"number"}
          isRequired
          placeholder={"eg: 10000"}
          label={"Amount (Rs.)"}
          name={"amount"}
        />
      </div>
      <FormSubmitButtonsComponent />
    </Form>
  );
};

export default EditSalaryPage;
