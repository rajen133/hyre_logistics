import React from "react";
import { Form, Formik } from "formik";
import { useLocation, useNavigate } from "react-router-dom";
import { MyButton, PageTemplate } from "components";
import { PageLinks } from "constant";
import { CourierRateFormik } from "../helpers";
import { useAuthorization } from "hooks";
import ViewCourierRateForm from "../components/ViewCourierRateForm";

function ViewCourierRatePage() {
  const { currentVendorId, isVendor } = useAuthorization();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <PageTemplate
      backLink={PageLinks.dashboard.more}
      title={"Manage Courier Rate"}
      titleRightChildren={
        !isVendor ? (
          <MyButton
            name="Edit Rate"
            onClick={() => navigate(`${PageLinks.vendor.courierRateEdit}${location.search}`)}
          />
        ) : undefined
      }
    >
      <Formik
        enableReinitialize
        initialValues={CourierRateFormik.initialValues({
          vendor: currentVendorId,
          mode: "view",
        })}
        onSubmit={() => undefined}
      >
        <Form className={"h-full overflow-y-scroll hide-scrollbar"}>
          <ViewCourierRateForm />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default ViewCourierRatePage;
