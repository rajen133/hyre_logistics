import React from "react";
import { MyInput } from "components";
import { useFormikContext } from "formik";
import { IUserPackageOrderPayload } from "interfaces";

export function PickupDetailsForm() {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  return (
    <div className={"flex flex-col"}>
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
          name={"specialInstructionByCustomer"}
          inputType={"text-area"}
          placeholder={"Enter instruction"}
          label={"Instruction"}
        />
      </div>
    </div>
  );
}

export function ConsigneeForm() {
  return (
    <div className={"bg-white rounded-md flex flex-col gap-4  p-4"}>
      <MyInput
        name={`consignee.name`}
        isRequired
        placeholder={"eg: John Doe"}
        label={"Name"}
      />
      <MyInput
        name={`consignee.email`}
        placeholder={"eg: john@gmail.com"}
        label={"Email"}
      />
      <div className={"grid grid-cols-2 items-start gap-4"}>
        <MyInput
          name={`consignee.phone`}
          isRequired
          placeholder={"eg: 9844502265"} // TODO: update phone number
          label={"Phone"}
        />
        <MyInput
          name={`consignee.secondaryPhone`}
          placeholder={"eg: 9844502265"} // TODO: update phone number
          label={"Secondary phone"}
        />
      </div>

      <div className={"flex flex-col gap-2"}>
        <span className={"font-medium"}>Address</span>
        <div className={"grid grid-cols-2 gap-4 items-start"}>
          <MyInput
            name={`consignee.address.street`}
            placeholder={"Enter street"}
            label={"Street"}
          />{" "}
          <MyInput
            name={`consignee.address.city`}
            placeholder={"Enter city"}
            label={"City"}
          />{" "}
          <MyInput
            name={`consignee.address.county`}
            placeholder={"Enter county"}
            label={"County"}
          />{" "}
          <MyInput
            name={`consignee.address.postalCode`}
            placeholder={"Enter postal code"}
            label={"Postal code"}
          />
        </div>
      </div>
    </div>
  );
}

export function ShipperForm() {
  return (
    <div className={"bg-white rounded-md flex flex-col gap-4  p-4"}>
      <MyInput
        name={`shipper.name`}
        isRequired
        placeholder={"eg: John Doe"}
        label={"Name"}
      />{" "}
      <MyInput
        name={`shipper.email`}
        placeholder={"eg: shipper@gmail.com"}
        label={"Email"}
      />
      <MyInput
        name={`shipper.phone`}
        isRequired
        placeholder={"eg: 9844502265"} // TODO: update phone number
        label={"Contact"}
      />
      <MyInput
        name={`shipper.address`}
        isRequired
        placeholder={"eg: Jadibutti, Kathmandu"}
        label={"Address"}
      />
      <MyInput
        name={`shipper.landmark`}
        placeholder={"eg: Near Fut sal ground"}
        label={"Landmark"}
      />
    </div>
  );
}

export function PickupAgentForm() {
  return (
    <>
      <MyInput
        name={"name"}
        isRequired
        label={"Name"}
        placeholder={"Enter name"}
      />
      <MyInput name={"email"} label={"Email"} placeholder={"Enter email"} />
      <MyInput
        name={"phone"}
        isRequired
        label={"Phone"}
        placeholder={"Enter phone"}
      />
      <MyInput
        name={"remarks"}
        label={"Remarks"}
        inputType={"text-area"}
        placeholder={"Enter remarks"}
      />
    </>
  );
}

export function PackageForm() {
  return <div></div>;
}
