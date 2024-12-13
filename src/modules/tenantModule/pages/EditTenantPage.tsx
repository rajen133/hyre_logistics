import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext } from "context";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";
import { EventInterface, ParamsStringEnum } from "interfaces";

import { TenantContext } from "../context";
import { TenantFormik } from "../helpers";
import { TenantForm } from "../components";

function EditTenantPage() {
  const params = useParams<ParamsStringEnum>();
  const editID = params?.id;
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);

  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(TenantContext);

  const submitHandler = async (values: any, actions: any) => {
    let payload: EventInterface = { ...values };

    editDetailsHandler(payload, actions, {
      onSuccess(): any {
        navigate(PageLinks.tenant.list);
      },
    });
  };
  useEffect(() => {
    (async () => {
      if (editID) {
        setLoadingState(true);
        await getDetailsHandler(editID);
        setLoadingState(false);
      }
    })();
  }, [editID]);
  return (
    <PageTemplate
      title={editID ? "Edit Tenant" : "Add Tenant"}
      haveBackPath={{
        path: PageLinks.tenant.list,
        name: "Back",
      }}
    >
      <Formik
        enableReinitialize
        initialValues={TenantFormik.initialValues(editID && details)}
        validationSchema={TenantFormik.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <TenantForm />
              <FormSubmitButtonsComponent
                submitButton={{
                  isLoading: isSubmitting,
                }}
                isEdit={!!editID}
              />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditTenantPage;
