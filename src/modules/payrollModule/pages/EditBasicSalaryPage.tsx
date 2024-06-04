import React, { useContext, useEffect } from "react";

import { Form, Formik, FormikBag } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext } from "context";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { FormSubmitButtonsComponent } from "components";

import { BasicSalaryContext } from "../context";
import { EditBasicSalaryForm } from "../components";
import { BasicSalaryFormik } from "../helpers";

function EditBasicSalaryPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();

  const isEdit = params.id;

  const {
    state: { fiscalActiveYear },
  } = useContext(AppContext);
  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(BasicSalaryContext);

  useEffect(() => {
    if (isEdit) {
      getDetailsHandler(isEdit);
    }
  }, [isEdit]);

  const submitHandler = async (values: any, actions?: FormikBag<any, any>) => {
    editDetailsHandler(values, actions, {
      onSuccess(payload) {
        navigate(PageLinks.basicSalary.list);
      },
    });
  };

  return (
    <PageTemplate
      title={isEdit ? "Edit Basic Salary" : "Create Basic Salary"}
      haveBackPath={{
        path: PageLinks.basicSalary.list,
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
          initialValues={BasicSalaryFormik.initialValues(
            isEdit
              ? details
              : {
                  year_id: fiscalActiveYear,
                },
          )}
          validationSchema={BasicSalaryFormik.validationSchema}
          onSubmit={submitHandler}
        >
          <Form className={"flex flex-col gap-5 w-full"}>
            <EditBasicSalaryForm />
            <FormSubmitButtonsComponent />
          </Form>
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default EditBasicSalaryPage;
