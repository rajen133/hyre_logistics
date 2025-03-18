import React, { useContext, useEffect, useMemo, useState } from "react";
import { MyButton, MyInput, MyModal, PageTemplate } from "components";
import { PageLinks } from "constant";
import { Form, Formik, useFormikContext } from "formik";
import { calculatePackageWeight, OrderFormik } from "../helpers";

import { OrderContext } from "../context";
import { FITOrderForm } from "../components";
import {
  AppIconType,
  IFreightCharge,
  IUserPackageOrderPayload,
} from "interfaces";
import { getDeliveryTypeOptions, getIconsHandler } from "utils";
import { useApiManager, useAuthorization } from "hooks";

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
        // validationSchema={OrderFormik.validationSchema}
        onSubmit={onSubmit}
      >
        <Form className={"flex flex-col gap-5 h-full overflow-y-scroll"}>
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
  const [freightCharge, setFreightCharge] = useState<Partial<IFreightCharge>>(
    {},
  );

  const { currentVendorId } = useAuthorization();
  const { getBillDetailsHandler } = useContext(OrderContext);
  const WeightIcon = getIconsHandler(AppIconType.WEIGHT);
  const packageWeight = calculatePackageWeight(values?.itemsVendor);

  const totalWeight = useMemo(() => {
    return calculatePackageWeight(values?.itemsVendor) || 0;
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
  useEffect(() => {
    if (!values?.deliveryType) return;
    (async () => {
      const data = await getBillDetailsHandler({
        vendor: currentVendorId,
        deliveryType: values?.deliveryType,
        sourceCountry: values?.sourceCountry,
        destinationCountry: values?.destinationCountry,
        weight: packageWeight,
      });
      setFreightCharge(data);
    })();
  }, [values?.deliveryType]);
  return (
    <MyModal onCancel={closeHandler} title={"Confirm Order Details"}>
      <div className={"flex flex-col gap-5 mt-5"}>
        <MyInput
          name={"deliveryType"}
          label={"Delivery type"}
          inputType={"select"}
          isRequired
          placeholder={"Select delivery type"}
          options={getDeliveryTypeOptions(deliveryTypes?.docs)}
        />

        {values?.deliveryType && (
          <div className={"flex flex-col gap-2  border rounded-md"}>
            <div className={"flex flex-col gap-2 p-2 text-sm"}>
              <div className={`flex justify-between`}>
                <div>Total approx. weight</div>
                <div className={"flex items-center gap-2"}>
                  <WeightIcon />
                  <div>{packageWeight} kg.</div>
                </div>
              </div>
              <div className={`flex justify-between `}>
                <div>Total packages</div>
                <div className={"flex items-center gap-2"}>
                  <div>{values?.itemsVendor?.length}</div>
                </div>
              </div>
            </div>
            <div
              className={`flex flex-col gap-2 border-t pt-2 p-2  text-gray-500 text-sm`}
            >
              <div className={"grid grid-cols-[1fr_50px]"}>
                <span className={""}>Base charge</span>
                <span>Rs. {freightCharge?.baseCharge}</span>
              </div>
              <div className={"grid grid-cols-[1fr_50px] pb-2"}>
                <span>Freight charge</span>
                <span>Rs. {freightCharge?.freightCharge}</span>
              </div>
              <div
                className={
                  "grid grid-cols-[1fr_50px] border-t py-2 text-primary"
                }
              >
                <span>Total freight charge</span>
                <span>Rs. {freightCharge?.totalFreightCharge}</span>
              </div>
              <MyButton onClick={() => handleSubmit()} name={"Confirm"} />
            </div>
          </div>
        )}
      </div>
    </MyModal>
  );
};
export default CreateFITPage;
