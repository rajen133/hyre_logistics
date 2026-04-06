import React, { useContext, useMemo } from "react";
import { Form, Formik } from "formik";
import { MyFormSubmitButton, MyInput, MyModal } from "components";
import { OptionContext } from "context";
import { CourierRateContext } from "../context";
import { getCountryOptions, getDeliveryTypeOptions, getVendorOptions } from "utils";
import * as yup from "yup";
import { sortVendorsByName } from "./courierRateFormUtils";

type CloneRateFormValues = {
  vendor?: string;
  deliveryType?: string;
  sourceCountry?: string;
  destinationCountry?: string;
  courierRateID: string;
};

type CloneRateSlapModalProps = {
  rateSlab: string;
  vendor?: string;
  closeHandler(): void;
  sourceCountry?: string;
  destinationCountry?: string;
  deliveryType?: string;
};

const CloneRateSlapModal = ({
  rateSlab,
  vendor,
  closeHandler,
  destinationCountry,
  sourceCountry,
  deliveryType,
}: CloneRateSlapModalProps) => {
  const {
    options: { deliveryTypes, vendors },
  } = useContext(OptionContext);
  const sortedVendors = useMemo(() => sortVendorsByName(vendors), [vendors]);
  const { cloneRateSlapHandler, getListHandler } = useContext(CourierRateContext);
  const onSubmitHandler = async (values: CloneRateFormValues) => {
    await cloneRateSlapHandler(values, {
      onSuccess: async () => {
        await getListHandler({ vendor: values?.vendor });
      },
    });
  };
  return (
    <MyModal onCancel={closeHandler} title={"Clone Rate Slap"}>
      <Formik
        initialValues={{
          vendor: vendor,
          deliveryType: deliveryType,
          sourceCountry: sourceCountry,
          destinationCountry: destinationCountry,
          courierRateID: rateSlab,
        }}
        validationSchema={yup.object().shape({
          vendor: yup.string().required(" "),
          deliveryType: yup.string().required(" "),
          sourceCountry: yup.string().required(" "),
          destinationCountry: yup.string().required(" "),
          courierRateID: yup.string().required(" "),
        })}
        onSubmit={onSubmitHandler}
      >
        {({ values }) => (
          <Form className={"flex flex-col gap-2"}>
            <MyInput
              label={"Vendor"}
              name={"vendor"}
              isRequired
              inputType={"select"}
              options={getVendorOptions(sortedVendors)}
            />{" "}
            <MyInput
              label={"Source"}
              name={"sourceCountry"}
              isRequired
              inputType={"select"}
              options={getCountryOptions().filter((o) => o.value !== values.destinationCountry)}
            />{" "}
            <MyInput
              label={"Destination"}
              name={"destinationCountry"}
              isRequired
              inputType={"select"}
              options={getCountryOptions().filter((o) => o.value !== values.sourceCountry)}
            />{" "}
            <MyInput
              label={"Delivery Type"}
              name={"deliveryType"}
              isRequired
              inputType={"select"}
              options={getDeliveryTypeOptions(deliveryTypes)}
            />
            <MyFormSubmitButton />
          </Form>
        )}
      </Formik>
    </MyModal>
  );
};

export default CloneRateSlapModal;
