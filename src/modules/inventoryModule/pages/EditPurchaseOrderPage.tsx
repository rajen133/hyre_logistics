import React, { useContext, useEffect } from "react";

import { Form, Formik, FormikBag } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { PurchaseOrderInterface, ParamsStringEnum } from "interfaces";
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
    let payload: PurchaseOrderInterface = { ...values };
    payload.purchase_order = payload?.purchase_order?.map((e) => {
      e.price = e?.price_per_unit * e?.quantity || 0;
      return e;
    });

    editDetailsHandler(payload, actions, {
      onSuccess(payload) {
        navigate(PageLinks.inventoryPurchaseOrder.list);
      },
    });
  };

  return (
    <PageTemplate
      title={isEdit ? "Edit Purchase Order" : "Create Purchase Order"}
      breadcrumb={[
        {
          name: "Inventory",
        },
      ]}
      haveBackPath={{
        path: PageLinks.inventoryPurchaseOrder.list,
        name: "Back",
      }}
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
