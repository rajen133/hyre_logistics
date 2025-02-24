import React, { useContext, useEffect } from "react";

import { Form, Formik, FormikBag } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext } from "context";
import { PageTemplate } from "templates";
import { ExpensesInterface, ParamsStringEnum } from "interfaces";
import { FormSubmitButtonsComponent } from "components";

import { ExpensesContext } from "../context";
import { EditExpensesForm } from "../components";
import { ExpensesFormik } from "../helpers";

function EditExpensesPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();

  const isEdit = params.id;

  const {
    state: { fiscalActiveYear },
  } = useContext(AppContext);
  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(ExpensesContext);

  useEffect(() => {
    if (isEdit) {
      getDetailsHandler(isEdit);
    }
  }, [isEdit]);

  const submitHandler = async (
    values: ExpensesInterface,
    actions?: FormikBag<any, any>,
  ) => {
    editDetailsHandler({ ...values, month: String(values?.month) }, actions, {
      onSuccess(payload) {
        navigate(PageLinks.expenses.list);
      },
    });
  };

  return (
    <PageTemplate
      title={"Manage Expenses"}
      haveBackPath={{
        path: PageLinks.expenses.list,
        name: "Back",
      }}
      breadcrumb={[
        {
          name: "Finance",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <Formik
          enableReinitialize
          initialValues={ExpensesFormik.initialValues(
            isEdit
              ? details
              : {
                  year_id: fiscalActiveYear,
                },
          )}
          validationSchema={ExpensesFormik.validationSchema}
          onSubmit={submitHandler}
        >
          <Form className={"flex flex-col gap-5 w-full"}>
            <EditExpensesForm />
            <FormSubmitButtonsComponent />
          </Form>
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default EditExpensesPage;
