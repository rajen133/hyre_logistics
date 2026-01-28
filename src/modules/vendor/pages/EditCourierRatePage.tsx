import React, { useContext } from "react";
import { Modal } from "antd";
import { MyButton, PageTemplate } from "components";
import { PageLinks } from "constant";
import { CourierRateContext } from "../context";
import { Form, Formik } from "formik";
import { CourierRateFormik } from "../helpers";
import { EditCourierRateForm } from "../components";
import { useAuthorization } from "hooks";
import { useLocation, useNavigate } from "react-router-dom";
import { createCourierRateSubmitHandler } from "./courierRateSubmit";

function EditCourierRatePage() {
  const { editHandler } = useContext(CourierRateContext);
  const { currentVendorId, isVendor } = useAuthorization();
  const navigate = useNavigate();
  const location = useLocation();
  const confirmUpdate = () =>
    new Promise<boolean>((resolve) => {
      Modal.confirm({
        title: "Confirm update",
        content: "Are you sure you want to update this courier rate?",
        centered: true,
        okText: "Update",
        cancelText: "Cancel",
        okButtonProps: {
          className: `!bg-[#1677ff] !border-[#1677ff] !text-white hover:!bg-[#4096ff] hover:!border-[#4096ff]`,
        },
        onOk: () => resolve(true),
        onCancel: () => resolve(false),
      });
    });
  const onSubmit = createCourierRateSubmitHandler({
    confirmUpdate,
    editHandler,
    onAfterSuccess: () => navigate(`${PageLinks.vendor.courierRate}${location.search}`),
  });
  return (
    <PageTemplate
      backLink={isVendor ? PageLinks.vendor.courierRate : undefined}
      title={"Manage Courier Rate"}
      titleRightChildren={
        !isVendor ? (
          <MyButton
            name="Cancel"
            variant="outlined"
            onClick={() => navigate(`${PageLinks.vendor.courierRate}${location.search}`)}
          />
        ) : undefined
      }
    >
      <Formik
        enableReinitialize
        initialValues={CourierRateFormik.initialValues({
          vendor: currentVendorId,
          mode: "update",
        })}
        onSubmit={onSubmit}
      >
        <Form className={"h-full overflow-y-scroll hide-scrollbar"}>
          <EditCourierRateForm />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditCourierRatePage;
