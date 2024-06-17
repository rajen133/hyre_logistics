import React, { useContext, useEffect } from "react";

import { Form, Formik, FormikBag } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext } from "context";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { FormSubmitButtonsComponent } from "components";

import { RulePolicyContext } from "../context";
import { EditRulePolicyForm } from "../components";
import { RulePolicyFormik } from "../helpers";

function EditRulePolicyPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();

  const isEdit = params.id;

  const {
    state: { fiscalActiveYear },
  } = useContext(AppContext);
  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(RulePolicyContext);

  useEffect(() => {
    if (isEdit) {
      getDetailsHandler(isEdit);
    }
  }, [isEdit]);

  const submitHandler = async (values: any, actions?: FormikBag<any, any>) => {
    editDetailsHandler(values, actions, {
      onSuccess(payload) {
        navigate(PageLinks.rulePolicy.list);
      },
    });
  };

  return (
    <PageTemplate
      title={isEdit ? "Edit Rule Policy" : "Create Rule Policy"}
      haveBackPath={{
        path: PageLinks.rulePolicy.list,
        name: "Back",
      }}
      breadcrumb={[
        {
          name: "Payroll",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <Formik
          enableReinitialize
          initialValues={RulePolicyFormik.initialValues(
            isEdit
              ? details
              : {
                  year_id: fiscalActiveYear,
                },
          )}
          validationSchema={RulePolicyFormik.validationSchema}
          onSubmit={submitHandler}
        >
          <Form className={"flex flex-col gap-5 w-full"}>
            <EditRulePolicyForm />
            <FormSubmitButtonsComponent />
          </Form>
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default EditRulePolicyPage;
