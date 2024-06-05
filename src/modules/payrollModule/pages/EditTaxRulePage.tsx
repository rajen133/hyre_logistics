import React, { useContext, useEffect } from "react";

import { Form, Formik, FormikBag } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext } from "context";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { FormSubmitButtonsComponent } from "components";

import { TaxRuleContext } from "../context";
import { EditTaxRuleForm } from "../components";
import { TaxRuleFormik } from "../helpers";

function EditTaxRulePage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();

  const isEdit = params.id;

  const {
    state: { fiscalActiveYear },
  } = useContext(AppContext);
  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(TaxRuleContext);

  useEffect(() => {
    if (isEdit) {
      getDetailsHandler(isEdit);
    }
  }, [isEdit]);

  const submitHandler = async (values: any, actions?: FormikBag<any, any>) => {
    editDetailsHandler(values, actions, {
      onSuccess(payload) {
        navigate(PageLinks.taxRule.list);
      },
    });
  };

  return (
    <PageTemplate
      title={isEdit ? "Edit Tax Rule" : "Create Tax Rule"}
      haveBackPath={{
        path: PageLinks.taxRule.list,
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
          initialValues={TaxRuleFormik.initialValues(
            isEdit
              ? details
              : {
                  year_id: fiscalActiveYear,
                },
          )}
          validationSchema={TaxRuleFormik.validationSchema}
          onSubmit={submitHandler}
        >
          <Form className={"flex flex-col gap-5 w-full"}>
            <EditTaxRuleForm />
            <FormSubmitButtonsComponent />
          </Form>
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default EditTaxRulePage;
