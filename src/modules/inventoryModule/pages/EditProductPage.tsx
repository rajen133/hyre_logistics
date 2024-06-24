import React, { useContext, useEffect } from "react";

import { Form, Formik, FormikBag } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { FormSubmitButtonsComponent } from "components";

import { ProductContext } from "../context";
import { EditProductForm } from "../components";
import { ProductFormik } from "../helpers";

function EditProductPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();

  const isEdit = params.id;

  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(ProductContext);

  useEffect(() => {
    if (isEdit) {
      getDetailsHandler(isEdit);
    }
  }, [isEdit]);

  const submitHandler = async (values: any, actions?: FormikBag<any, any>) => {
    editDetailsHandler(values, actions, {
      onSuccess(payload) {
        navigate(PageLinks.inventoryProduct.list);
      },
    });
  };

  return (
    <PageTemplate
      title={isEdit ? "Edit Product" : "Create Product"}
      haveBackPath={{
        path: PageLinks.inventoryProduct.list,
        name: "Back",
      }}
      breadcrumb={[
        {
          name: "Inventory",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <Formik
          enableReinitialize
          initialValues={ProductFormik.initialValues(isEdit ? details : {})}
          validationSchema={ProductFormik.validationSchema}
          onSubmit={submitHandler}
        >
          <Form className={"flex flex-col gap-5 w-full"}>
            <EditProductForm />
            <FormSubmitButtonsComponent />
          </Form>
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default EditProductPage;
