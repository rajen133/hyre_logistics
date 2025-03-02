import React, { useContext } from "react";
import { MyFormSubmitButton, PageTemplate } from "components";
import { PageLinks } from "constant";
import { CourierRateContext } from "../context";
import { useQueryParams } from "hooks";
import { Form, Formik } from "formik";
import { CourierRateFormik } from "../helpers";
import { useNavigate } from "react-router-dom";
import { EditCourierRateForm } from "../components";

function EditCourierRatePage() {
  const { editId } = useQueryParams();
  const navigate = useNavigate();
  const { editHandler, details } = useContext(CourierRateContext);

  const onSubmit = async (values: any) => {
    await editHandler(values, {
      onSuccess: async () => {
        navigate(PageLinks.vendor.list);
      },
    });
  };
  return (
    <PageTemplate
      breadcrumb={[
        {
          path: PageLinks.dashboard.list,
          name: "Home",
        },
      ]}
      backLink={PageLinks.dashboard.list}
      title={"Manage Courier Rate"}
    >
      <Formik
        enableReinitialize
        initialValues={CourierRateFormik.initialValues({})}
        onSubmit={onSubmit}
      >
        <Form>
          <EditCourierRateForm />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditCourierRatePage;
