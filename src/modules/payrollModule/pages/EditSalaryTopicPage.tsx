import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { FormSubmitButtonsComponent } from "components";

import { SalaryTopicContext } from "../context";
import { EditSalaryTopicForm } from "../components";
import { SalaryTopicFormik } from "../helpers";
import { OptionContext } from "context";

function EditSalaryTopicPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();

  const isEdit = params.id;

  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(SalaryTopicContext);
  const {
    handlers: { getSalaryTopicHandler },
  } = useContext(OptionContext);

  useEffect(() => {
    if (isEdit) {
      getDetailsHandler(isEdit);
    }
  }, [isEdit]);

  const submitHandler = async (values: any, actions?: any) => {
    editDetailsHandler(values, actions, {
      onSuccess(payload) {
        getSalaryTopicHandler();
        navigate(PageLinks.salaryTopics.list);
      },
    });
  };

  return (
    <PageTemplate
      title={isEdit ? "Edit Salary Topic" : "Create Salary Topic"}
      haveBackPath={{
        path: PageLinks.salaryTopics.list,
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
          initialValues={SalaryTopicFormik.initialValues(isEdit && details)}
          validationSchema={SalaryTopicFormik.validationSchema}
          onSubmit={submitHandler}
        >
          <Form className={"flex flex-col gap-5 w-full"}>
            <EditSalaryTopicForm />
            <FormSubmitButtonsComponent />
          </Form>
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default EditSalaryTopicPage;
