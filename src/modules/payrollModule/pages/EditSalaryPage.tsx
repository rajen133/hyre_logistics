import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { ParamsStringEnum } from "interfaces";
import {
  BoxModal,
  FormSubmitButtonsComponent,
  MySelectField,
  MyTextField,
} from "components";

import { OptionContext } from "context";
import { usePageQueryHook } from "hooks";
import { decodeSalaryTopicOptionsHandler } from "utils";

import { SalaryContext } from "../context";
import { StaffSalaryFormik } from "../helpers";

function EditSalaryPage() {
  const params = useParams<ParamsStringEnum>();

  const isEdit = params.id;

  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler, getListsHandler },
  } = useContext(SalaryContext);
  const {
    options: { salaryTopicOptions },
  } = useContext(OptionContext);
  const { staff_id, navigateWithReturnURL } = usePageQueryHook();

  useEffect(() => {
    if (isEdit) {
      getDetailsHandler(isEdit);
    }
  }, [isEdit]);

  const submitHandler = async (values: any, actions?: any) => {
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
                },
          )}
          validationSchema={StaffSalaryFormik.validationSchema}
          onSubmit={submitHandler}
        >
          <Form className={"flex flex-col gap-5 w-full"}>
            <div className={"grid grid-cols-2 gap-2 items-start"}>
              <MySelectField
                name={"salary_topic_id"}
                isRequired
                label={"Salary Topic"}
                option={{
                  selectOptions:
                    decodeSalaryTopicOptionsHandler(salaryTopicOptions),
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
        </Formik>
      </div>
    </BoxModal>
  );
}

export default EditSalaryPage;
