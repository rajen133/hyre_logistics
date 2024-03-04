import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";

import { PageTemplate } from "templates";
import { AppContext } from "context";

import { StudentAttributeFormik } from "../helpers";
import { AttributeContext } from "../context";
import { StudentAttributeForm } from "../components";
import { FormSubmitButtonsComponent } from "components";

function StudentAttributeManagementPage() {
  const {
    details,
    getCustomAttributeListHandler,
    handlers: { getDetailsHandler, editDetailsHandler },
  } = useContext(AttributeContext);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);

  useEffect(() => {
    (async () => {
      setLoadingState(true);
      await Promise.all([getCustomAttributeListHandler(), getDetailsHandler()]);
      setLoadingState(false);
    })();
  }, []);

  const submitHandler = async (values: any) => {
    let payload = {
      fields: {
        editable: values,
      },
    };
    editDetailsHandler(payload, undefined, {
      onSuccess(): any {},
    });
  };
  return (
    <PageTemplate
      title={"Student Attribute Management"}
      breadcrumb={[
        {
          name: "Platform Setting",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={StudentAttributeFormik.initialValues(
          details?.fields?.editable,
        )}
        validationSchema={StudentAttributeFormik.validationSchema}
        onSubmit={submitHandler}
      >
        <Form className={"flex flex-col gap-5"}>
          <StudentAttributeForm />
          <FormSubmitButtonsComponent />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default StudentAttributeManagementPage;
