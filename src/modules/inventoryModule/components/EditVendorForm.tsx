import React from "react";
import { MyTextField } from "components";

function EditVendorForm() {
  return (
    <div className={"grid grid-cols-2 gap-2 items-start"}>
      <MyTextField
        isRequired
        name={"name"}
        label={"Vendor Name"}
        placeholder={"eg: Ram Stationery"}
      />{" "}
      <MyTextField
        isRequired
        name={"address"}
        label={"Address"}
        placeholder={"eg: Jadibutti, Kathmandu"}
      />
      <MyTextField
        name={"email"}
        isRequired
        label={"Email"}
        placeholder={"eg: ram@stationery.com"}
      />{" "}
      <MyTextField
        isRequired
        name={"contact_no"}
        label={"Contact Number"}
        placeholder={"eg: 9811111111"}
      />{" "}
      <MyTextField
        isRequired
        name={"contact_person"}
        label={"Contact Person"}
        placeholder={"eg: Ram Nepali"}
      />{" "}
      <MyTextField
        isRequired
        name={"pan"}
        label={"PAN"}
        placeholder={"Enter PAN"}
      />
      <MyTextField
        isRequired
        name={"vat"}
        label={"VAT"}
        placeholder={"Enter VAT"}
      />
    </div>
  );
}

export default EditVendorForm;
