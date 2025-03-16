import React from "react";
import { MyInput } from "components";
import { useFormikContext } from "formik";
import { IUserPackageOrderPayload } from "interfaces";
import {
  ConsigneeForm,
  CourierPackageAndBillingDetails,
  PickupAgentForm,
  PickupDetailsForm,
  ShipperForm,
} from "../components";
import { StepEnum } from "../helpers";

interface IProps {
  nextStepHandler?: (index: StepEnum) => any;
}
function CheckoutTab({ nextStepHandler }: IProps) {
  return (
    <div className={"flex flex-col gap-5 w-full"}>
      <div className={"bg-white rounded-md flex flex-col  w-full"}>
        <PickupDetailsForm />
      </div>
      <div className={"flex flex-col gap-3"}>
        <span className={" text-gray-500"}>Consignee Details</span>
        <ConsigneeForm />
      </div>{" "}
      <div className={"flex flex-col gap-3"}>
        <span className={" text-gray-500"}>Shipper Details</span>
        <ShipperForm />
      </div>
      <CourierPackageAndBillingDetails
        nextStepHandler={nextStepHandler}
        calculateBill
        showCourierDetails
      />
    </div>
  );
}

export default CheckoutTab;
