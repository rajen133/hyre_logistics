import React, { useContext, useEffect, useMemo, useState } from "react";
import { MyButton, MyInput, MyModal, PageTemplate } from "components";
import { PageLinks } from "constant";
import { Form, Formik, useFormikContext } from "formik";
import { calculatePackageWeight, OrderFormik } from "../helpers";

import { OrderContext } from "../context";
import { FITOrderForm } from "../components";
import { IUserPackageOrderPayload } from "interfaces";
import { getCountryOptions, getDeliveryTypeOptions } from "utils";
import { useApiManager } from "hooks";

function CreateFITPage() {
  const { createFITOrderHandler } = useContext(OrderContext);
  const [showConfirmModal, setConfirmModal] = useState(false);

  const onSubmit = async (values: IUserPackageOrderPayload) => {
    try {
      if (!showConfirmModal) {
        setConfirmModal(true);
        return;
      }
      await createFITOrderHandler(values, {
        onSuccess: async () => {
          // navigate(PageLinks.vendor.list);
        },
      });
    } catch (err) {
      console.log(err, "error");
    }
  };
  return (
    <PageTemplate backLink={PageLinks.dashboard.list} title={"Create FIT"}>
      <Formik
        enableReinitialize
        initialValues={OrderFormik.fitValues({})}
        onSubmit={onSubmit}
      >
        <Form className={"flex flex-col gap-5"}>
          <FITOrderForm />
          {showConfirmModal && (
            <ConfirmModal closeHandler={() => setConfirmModal(false)} />
          )}
        </Form>
      </Formik>
    </PageTemplate>
  );
}

const ConfirmModal = ({ closeHandler }: { closeHandler: any }) => {
  const { values, handleSubmit } = useFormikContext<IUserPackageOrderPayload>();
  const { getDeliveryTypeHandler, deliveryTypes } = useApiManager();
  const totalWeight = useMemo(() => {
    return calculatePackageWeight(values) || 0;
  }, [values?.itemsVendor]);
  useEffect(() => {
    (async () => {
      if (!(values?.sourceCountry && values?.destinationCountry)) return;
      await getDeliveryTypeHandler(
        values?.sourceCountry,
        values?.destinationCountry,
      );
    })();
  }, [values?.sourceCountry, values?.destinationCountry, totalWeight]);
  return (
    <MyModal onCancel={closeHandler} title={"Select delivery type"}>
      <div className={"flex flex-col gap-5"}>
        <div className={"grid grid-cols-2 items-start gap-5"}>
          <MyInput
            name={"sourceCountry"}
            inputType={"select"}
            label={"Source country"}
            isRequired
            placeholder={"Select country"}
            options={getCountryOptions()}
          />{" "}
          <MyInput
            name={"destinationCountry"}
            inputType={"select"}
            label={"Destination country"}
            placeholder={"Select country"}
            isRequired
            options={getCountryOptions()}
          />
        </div>
        {deliveryTypes?.docs?.length > 0 && (
          <>
            <MyInput
              name={"deliveryType"}
              label={"Delivery type"}
              inputType={"select"}
              isRequired
              placeholder={"Select delivery type"}
              options={getDeliveryTypeOptions(deliveryTypes?.docs)}
            />
            <MyButton name={"Submit"} onClick={() => handleSubmit()} />
          </>
        )}
      </div>
    </MyModal>
  );
};
export default CreateFITPage;
