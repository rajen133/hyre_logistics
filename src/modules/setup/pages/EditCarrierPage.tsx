import React, { useContext, useEffect } from "react";
import {
  MyFormSubmitButton,
  MyInput,
  PageTemplate,
} from "components";
import { PageLinks } from "constant";
import { CarrierContext } from "../context";
import { useQueryParams } from "hooks";
import { Form, Formik } from "formik";
import { CarrierFormik } from "../helpers";
import { useNavigate } from "react-router-dom";

function EditCarrierPage() {
  const { editId } = useQueryParams();
  const navigate = useNavigate();
  const { editHandler, details, getDetailsHandler } =
    useContext(CarrierContext);

  useEffect(() => {
    (async () => {
      if (editId) {
        await getDetailsHandler(editId);
      }
    })();
  }, [editId]);
  const onSubmit = async (values: any) => {
    await editHandler(values, {
      onSuccess: async () => {
        navigate(PageLinks.carrier.list);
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
        {
          path: PageLinks.carrier.list,
          name: "Carrier",
        },
      ]}
      backLink={PageLinks.carrier.list}
      title={editId ? "Edit Carrier" : "Create Carrier"}
    >
      <Formik
        enableReinitialize
        initialValues={CarrierFormik.initialValue(editId ? details : {})}
        validationSchema={CarrierFormik.validationSchema}
        onSubmit={onSubmit}
      >
        {() => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <MyInput
                label={"Name"}
                name={"name"}
                isRequired
                placeholder={"eg: FedEx"}
              />
              <MyInput
                label={"Logo"}
                name={"logo"}
                placeholder={"Logo file name or URL"}
              />
              <MyInput
                label={"Description"}
                name={"description"}
                inputType={"text-area"}
                placeholder={"Write about carrier"}
              />
              <MyFormSubmitButton />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditCarrierPage;
