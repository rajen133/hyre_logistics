import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { AppContext, OptionContext } from "context";
import {
  FormSubmitButtonsComponent,
  MyStudentSelectInput,
  MyTextField,
} from "components";

import { DepositFormik } from "../helpers";
import { DepositContext } from "../context";

function EditDepositPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);

  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(DepositContext);
  const {
    handlers: { getFeeCategoryOptionsHandler },
  } = useContext(OptionContext);

  const editID = params.id;

  useEffect(() => {
    (async () => {
      setLoadingState(true);
      await Promise.all([editID && getDetailsHandler(editID)]);
      setLoadingState(false);
    })();
  }, [editID]);

  const submitHandler = async (values: any, actions: any) => {
    editDetailsHandler(values, actions, {
      onSuccess(): any {
        getFeeCategoryOptionsHandler();
        navigate(PageLinks.deposit.list);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Student Deposit" : "Add Student Deposit"}
      breadcrumb={[
        {
          name: "Billing",
        },
        {
          name: "Student Deposit",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
      haveBackPath={{
        path: PageLinks.deposit.list,
        name: "Back",
      }}
    >
      <Formik
        enableReinitialize
        initialValues={DepositFormik.initialValues(editID && details)}
        validationSchema={DepositFormik.validationSchema}
        onSubmit={submitHandler}
      >
        {({ values, errors, setFieldValue }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <div className={"grid grid-cols-3 gap-5 items-start"}>
                <MyStudentSelectInput
                  value={values?.student_id}
                  label={"Student"}
                  forceShowErrorMessage={errors?.["student_id"]?.toString()}
                  isRequired={true}
                  onChangeCallback={async (value) => {
                    await setFieldValue("student_id", value);
                  }}
                />
                <MyTextField
                  name={"amount"}
                  label={"Amount"}
                  isRequired
                  type={"number"}
                  placeholder={"Eg: 2000"}
                />
              </div>
              <div className={"grid grid-cols-3 gap-5 items-start"}>
                <MyTextField
                  name={"deposited_by"}
                  label={"Deposited By"}
                  placeholder={"Eg: Ram Shrestha"}
                  isRequired
                />{" "}
                <MyTextField
                  name={"contact_no"}
                  label={"Contact"}
                  isRequired
                  placeholder={"Eg: 98********"}
                />
              </div>

              <FormSubmitButtonsComponent isEdit={!!editID} />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditDepositPage;
