import React, { useEffect } from "react";
import {
  CourierPackageAndBillingDetails,
  ManageConsigneeDetails,
  ManageShipperDetails,
  PickupDetailsForm,
} from "../components";
import { StepEnum } from "../helpers";
import { useFormikContext } from "formik";
import { IUserPackageOrderPayload } from "interfaces";

interface IProps {
  nextStepHandler?: (index: StepEnum) => any;
}
function CheckoutTab({ nextStepHandler }: IProps) {
  const { values, setFieldValue, errors } =
    useFormikContext<IUserPackageOrderPayload>();
  useEffect(() => {
    (async () => {
      if (!values?.destinationCountry) return;
      await setFieldValue("consignee.country", values?.destinationCountry);
    })();
  }, [values?.destinationCountry]);
  return (
    <div className={"grid sm:grid-cols-2 grid-cols-1 gap-5"}>
      <div className={"flex flex-col gap-5 w-full"}>
        <div className={"border rounded-md flex flex-col  w-full"}>
          <PickupDetailsForm />
        </div>
        <div className={"flex flex-col gap-3"}>
          <span className={" text-gray-500"}>
            Consignee Details<span className={"text-red-500"}> *</span>
          </span>
          <ManageConsigneeDetails />
        </div>{" "}
        <div className={"flex flex-col gap-3"}>
          <span className={" text-gray-500"}>
            Shipper Details <span className={"text-red-500"}> *</span>
          </span>
          <ManageShipperDetails />
        </div>
      </div>
      <div>
        <CourierPackageAndBillingDetails
          nextStepHandler={nextStepHandler}
          calculateBill
          showPackageDetails
          showCourierDetails
        />
      </div>
    </div>
  );
}

export default CheckoutTab;
