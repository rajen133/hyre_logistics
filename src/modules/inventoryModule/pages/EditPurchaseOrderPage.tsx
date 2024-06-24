import React, { useContext, useEffect } from "react";

import { Form, Formik, FormikBag } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { InventoryPurchaseOrderInterface, ParamsStringEnum } from "interfaces";
import { FormSubmitButtonsComponent } from "components";

import { PurchaseOrderContext } from "../context";
import { EditPurchaseOrderForm } from "../components";
import { PurchaseOrderFormik } from "../helpers";

function EditPurchaseOrderPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();

  const isEdit = params.id;

  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(PurchaseOrderContext);

  useEffect(() => {
    if (isEdit) {
      getDetailsHandler(isEdit);
    }
  }, [isEdit]);

  const submitHandler = async (values: any, actions?: FormikBag<any, any>) => {
    let payload: InventoryPurchaseOrderInterface = { ...values };
    payload.price =
      parseInt(String(payload.price_per_unit)) * parseInt(String(payload.qty));
    editDetailsHandler(payload, actions, {
      onSuccess(payload) {
        navigate(PageLinks.inventoryPurchaseOrder.list);
      },
    });
  };

  return (
    <PageTemplate
      title={isEdit ? "Edit Purchase Order" : "Create Purchase Order"}
      haveBackPath={{
        path: PageLinks.inventoryPurchaseOrder.list,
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
          initialValues={PurchaseOrderFormik.initialValues(
            isEdit ? details : {},
          )}
          validationSchema={PurchaseOrderFormik.validationSchema}
          onSubmit={submitHandler}
        >
          <Form className={"flex flex-col gap-5 w-full"}>
            <EditPurchaseOrderForm />
            <FormSubmitButtonsComponent />
          </Form>
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default EditPurchaseOrderPage;
