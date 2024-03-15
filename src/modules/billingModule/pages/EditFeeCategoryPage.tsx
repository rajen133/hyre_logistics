import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { AppContext, OptionContext } from "context";
import {
  FormSubmitButtonsComponent,
  MyCheckInput,
  MyTextField,
} from "components";

import { FeeCategoryFormikValue } from "../helpers";
import { FeeCategoryContext } from "../context";

function EditFeeCategoryPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);

  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(FeeCategoryContext);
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

  const submitHandler = async (values, actions) => {
    editDetailsHandler(values, actions, {
      onSuccess(): any {
        getFeeCategoryOptionsHandler();
        navigate(PageLinks.feeCategory.list);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Fee Category" : "Add Fee Category"}
      breadcrumb={[
        {
          name: "Billing",
        },
        {
          name: "Fee category",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={FeeCategoryFormikValue.initialValues(editID && details)}
        validationSchema={FeeCategoryFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        <Form className={"flex flex-col gap-5"}>
          <div className={"grid grid-cols-3 items-start gap-5"}>
            <MyTextField
              isRequired
              name={"title"}
              label={"Title"}
              placeholder={"eg: Admission Fee"}
            />
          </div>
          <div className={"grid grid-cols-3 items-start gap-5"}>
            <MyCheckInput
              isRequired
              valueTypeBoolean
              name={"is_recurring"}
              label={"Recurring"}
            />
            <MyCheckInput
              isRequired
              valueTypeBoolean
              name={"is_taxable"}
              label={"Taxable"}
            />
          </div>
          <FormSubmitButtonsComponent isEdit={!!editID} />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditFeeCategoryPage;
