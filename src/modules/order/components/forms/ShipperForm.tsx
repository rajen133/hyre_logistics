import React from "react";

import { MyInput } from "components";
import { CountryType } from "interfaces";

export function ShipperForm({ country }: { country?: CountryType }) {
  return (
    <div className={" flex flex-col gap-2"}>
      <MyInput name={`shipper.name`} isRequired placeholder={"eg: John Doe"} label={"Name"} />
      <MyInput name={`shipper.email`} placeholder={"eg: shipper@gmail.com"} label={"Email"} />
      <MyInput
        name={`shipper.phone`}
        isRequired
        phoneCountry={country}
        inputType={"phone"}
        placeholder={"Enter phone"}
        label={"Contact"}
      />
      <MyInput
        name={`shipper.address`}
        isRequired
        placeholder={"Enter address"}
        label={"Address"}
      />
      <MyInput name={`shipper.landmark`} placeholder={"Enter landmark"} label={"Landmark"} />
    </div>
  );
}
