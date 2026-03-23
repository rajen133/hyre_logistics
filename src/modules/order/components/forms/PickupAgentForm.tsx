import React, { useContext } from "react";

import { MyInput } from "components";
import { getVendorOptions } from "utils";
import { OptionContext } from "context";

export function PickupAgentForm() {
  const {
    options: { deliveryPartner },
  } = useContext(OptionContext);

  return (
    <>
      <MyInput
        name={"vendor"}
        isRequired
        inputType={"select"}
        placeholder={"Select delivery partner"}
        options={getVendorOptions(deliveryPartner)}
        label={"Delivery Partner"}
      />
      <MyInput name={"name"} isRequired label={"Name"} placeholder={"Enter name"} />
      <MyInput name={"email"} label={"Email"} placeholder={"Enter email"} />
      <MyInput
        name={"phone"}
        isRequired
        inputType={"phone"}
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
