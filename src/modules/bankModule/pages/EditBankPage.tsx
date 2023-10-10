import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MyTextField,
} from "components";

import { useNavigate, useParams } from "react-router-dom";
import { ParamsStringEnum, YearInterface } from "interfaces";
import { AppContext } from "context";
import { PageLinks } from "routes";

import { BankFormikValue } from "../helpers";
import { BankContext } from "../context";

function EditBankPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    bankDetails,
    handlers: { editBankHandler, getBankDetailsHandler },
  } = useContext(BankContext);
  const editID = params.id;

  useEffect(() => {
    (async () => {
      setLoadingState(true);
      if (editID) {
        await getBankDetailsHandler(editID);
      }
      setLoadingState(false);
    })();
  }, [editID]);

  const submitHandler = async (values, actions) => {
    editBankHandler(values, actions, {
      onSuccess(payload?: YearInterface): any {
        navigate(PageLinks.bank.listBank);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Bank" : "Create Bank"}
      breadcrumb={[
        {
          name: "Bank",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={BankFormikValue.initialValues(editID && bankDetails)}
        validationSchema={BankFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <FormWrapperComponent>
                <div className={"grid grid-cols-2 gap-5"}>
                  <MyTextField
                    isRequired
                    label={"Name"}
                    name={"name"}
                    placeholder={"eg: Nepal Rastriya Bank"}
                  />
                  <MyTextField
                    isRequired
                    label={"Code"}
                    name={"code"}
                    placeholder={"eg: NRB"}
                  />
                </div>
              </FormWrapperComponent>
              <FormSubmitButtonsComponent
                submitButton={{
                  isLoading: isSubmitting,
                }}
                isEdit={editID ? true : false}
              />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditBankPage;
