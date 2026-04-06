import React, { useContext, useEffect, useRef } from "react";
import { MyFormSubmitButton, PageTemplate } from "components";
import { PageLinks } from "constant";
import { OptionContext, VendorContext } from "context";
import { useQueryParams } from "hooks";
import { Form, Formik } from "formik";
import { IVendorFormValues, VendorFormik } from "../helpers";
import { useNavigate } from "react-router-dom";
import { EditVendorForm } from "../components";
import { DeliveryLocationTypeEnum } from "interfaces";

function EditVendorPage() {
  const { editId } = useQueryParams();
  const navigate = useNavigate();
  const { editHandler, details, getDetailsHandler } = useContext(VendorContext);
  const {
    handlers: { getDeliveryLocationOptions },
  } = useContext(OptionContext);
  const getDeliveryLocationOptionsRef = useRef(getDeliveryLocationOptions);
  const getDetailsHandlerRef = useRef(getDetailsHandler);

  useEffect(() => {
    getDeliveryLocationOptionsRef.current = getDeliveryLocationOptions;
  }, [getDeliveryLocationOptions]);

  useEffect(() => {
    getDetailsHandlerRef.current = getDetailsHandler;
  }, [getDetailsHandler]);

  useEffect(() => {
    (async () => {
      await getDeliveryLocationOptionsRef.current({
        toggleStatus: "on",
        nodeType: DeliveryLocationTypeEnum.SUB_ZONE,
        includeIDs: editId && details?.serviceArea ? [details.serviceArea] : [],
      });
      if (editId) {
        await getDetailsHandlerRef.current(editId);
      }
    })();
  }, [editId, details?.serviceArea]);
  const onSubmit = async (values: IVendorFormValues) => {
    await editHandler(values, {
      onSuccess: async () => {
        navigate(PageLinks.vendor.list);
      },
    });
  };
  return (
    <PageTemplate backLink={PageLinks.vendor.list} title={editId ? "Edit Vendor" : "Create Vendor"}>
      <Formik
        enableReinitialize
        initialValues={VendorFormik.initialValue(editId ? details : {})}
        validationSchema={VendorFormik.validationSchema}
        onSubmit={onSubmit}
      >
        <Form className={"flex flex-col gap-5"}>
          <EditVendorForm isEditMode={Boolean(editId)} />
          <MyFormSubmitButton />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditVendorPage;
