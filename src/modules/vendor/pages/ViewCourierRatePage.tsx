import React, { useContext } from "react";
import { Form, Formik, useFormikContext } from "formik";
import { useLocation, useNavigate } from "react-router-dom";
import { Modal } from "antd";
import { MyButton, PageTemplate } from "components";
import { PageLinks } from "constant";
import { CourierRateFormik } from "../helpers";
import { useAuthorization, useQueryParams } from "hooks";
import { EditCourierRateForm } from "../components";
import { CourierRateContext } from "../context";
import { ICourierRateForm, ICountryShippingRateForm } from "../interface";
import { createCourierRateSubmitHandler } from "./courierRateSubmit";

function ViewCourierRatePage() {
  const { currentVendorId, isVendor } = useAuthorization();
  const { editHandler } = useContext(CourierRateContext);
  const confirmUpdate = () =>
    new Promise<boolean>((resolve) => {
      Modal.confirm({
        title: "Confirm update",
        content: "Are you sure you want to update this courier rate?",
        centered: true,
        okText: "Update",
        cancelText: "Cancel",
        onOk: () => resolve(true),
        onCancel: () => resolve(false),
      });
    });
  const onSubmit = createCourierRateSubmitHandler({ confirmUpdate, editHandler });

  return (
    <Formik
      enableReinitialize
      initialValues={CourierRateFormik.initialValues({
        vendor: currentVendorId,
        mode: "view",
      })}
      onSubmit={onSubmit}
    >
      <CourierRateViewLayout isVendor={isVendor} />
    </Formik>
  );
}

export default ViewCourierRatePage;

const CourierRateViewLayout = ({ isVendor }: { isVendor: boolean }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getResponsiveBackLink } = useQueryParams();
  const { values } = useFormikContext<ICourierRateForm>();
  const hasSelectedCountry = values?.selectedCountryIndex !== "";
  const hasSelectedDelivery = values?.selectedDeliveryIndex !== "";
  const selectedCountry = values?.country?.[
    values?.selectedCountryIndex
  ] as ICountryShippingRateForm;
  const selectedDelivery = selectedCountry?.delivery?.[values?.selectedDeliveryIndex];
  const canEdit =
    values?.mode === "view" &&
    hasSelectedCountry &&
    hasSelectedDelivery &&
    !!selectedCountry &&
    !!selectedDelivery &&
    !selectedDelivery?.isNew;

  return (
    <PageTemplate
      backLink={getResponsiveBackLink()}
      title={"Manage Courier Rate"}
      titleRightChildren={
        !isVendor ? (
          <div className="flex items-center gap-3">
            {canEdit && (
              <MyButton
                name="Edit Rate"
                onClick={() => navigate(`${PageLinks.vendor.courierRateEdit}${location.search}`)}
              />
            )}
          </div>
        ) : undefined
      }
    >
      <Form className={"h-full overflow-y-scroll hide-scrollbar"}>
        <CourierRateViewContent />
      </Form>
    </PageTemplate>
  );
};

const CourierRateViewContent = () => {
  const { values } = useFormikContext<ICourierRateForm>();
  const mode = values?.mode || "view";
  const forceView = mode === "view";

  return (
    <EditCourierRateForm
      forceView={forceView}
      showVendorInput
      allowCreate
      allowManage={mode !== "update"}
    />
  );
};
