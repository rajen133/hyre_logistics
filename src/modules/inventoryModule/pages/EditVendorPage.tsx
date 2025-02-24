import React, { useContext, useEffect } from "react";

import { Form, Formik, FormikBag } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { FormSubmitButtonsComponent } from "components";

import { VendorContext } from "../context";
import { EditVendorForm } from "../components";
import { VendorFormik } from "../helpers";

function EditVendorPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();

  const isEdit = params.id;

  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(VendorContext);

  useEffect(() => {
    if (isEdit) {
      getDetailsHandler(isEdit);
    }
  }, [isEdit]);

  const submitHandler = async (values: any, actions?: FormikBag<any, any>) => {
    editDetailsHandler(values, actions, {
      onSuccess(payload) {
        navigate(PageLinks.inventoryVendor.list);
      },
    });
  };

  return (
    <PageTemplate
      title={isEdit ? "Edit Vendor" : "Create Vendor"}
      breadcrumb={[
        {
          name: "Inventory",
        },
      ]}
      haveBackPath={{
        path: PageLinks.inventoryVendor.list,
        name: "Back",
      }}
    >
      <div className={"flex flex-col gap-5"}>
        <Formik
          enableReinitialize
          initialValues={VendorFormik.initialValues(isEdit ? details : {})}
          validationSchema={VendorFormik.validationSchema}
          onSubmit={submitHandler}
        >
          <Form className={"flex flex-col gap-5 w-full"}>
            <EditVendorForm />
            <FormSubmitButtonsComponent />
          </Form>
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default EditVendorPage;
