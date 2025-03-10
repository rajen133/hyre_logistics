import React, { useContext } from "react";
import { MyInput } from "components";
import { useFormikContext } from "formik";
import { IUserPackageOrderPayload } from "interfaces";
import { CourierPackageAndBillingDetails } from "../components";
import { getConsigneeOptions } from "utils";
import { ConsigneeContext } from "context";
import { StepEnum } from "../helpers";

interface IProps {
  nextStepHandler?: (index: StepEnum) => any;
}
function CheckoutTab({ nextStepHandler }: IProps) {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const { lists: consignee } = useContext(ConsigneeContext);

  return (
    <div className={"flex flex-col gap-5 w-full"}>
      <div className={"bg-white rounded-md flex flex-col  w-full"}>
        <div className={" p-4 flex items-center justify-between border-b"}>
          <MyInput
            label={"Self drop-off at courier"}
            inputType={"checkbox"}
            name={`isSelfDrop`}
          />
        </div>
        <div className={"flex flex-col w-full p-4 gap-4"}>
          {!values?.isSelfDrop && (
            <MyInput
              name={`pickupTimeSlot`}
              inputType={"date"}
              showTime
              isRequired
              label={"Pickup time slot"}
            />
          )}
          <MyInput
            name={`consignee.profile`}
            inputType={"select"}
            options={getConsigneeOptions(consignee)}
            isRequired
            placeholder={"Select consignee"}
            label={"Consignee"}
          />{" "}
          <MyInput
            name={"specialInstructionByCustomer"}
            inputType={"text-area"}
            isRequired
            placeholder={"Enter instruction"}
            label={"Instruction"}
          />
        </div>
      </div>
      <div className={"flex flex-col gap-3"}>
        <span className={" text-gray-500"}>Shipper Details</span>
        <div className={"bg-white rounded-md flex flex-col gap-4  p-4"}>
          <MyInput
            name={`shipper.name`}
            isRequired
            placeholder={"eg: John Doe"}
            label={"Name"}
          />{" "}
          <MyInput
            name={`shipper.phone`}
            isRequired
            placeholder={"eg: 9844502265"} // TODO: update phone number
            label={"Contact"}
          />{" "}
          <MyInput
            name={`shipper.address`}
            isRequired
            placeholder={"eg: Sidney, Australia"}
            label={"Address"}
          />
        </div>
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
