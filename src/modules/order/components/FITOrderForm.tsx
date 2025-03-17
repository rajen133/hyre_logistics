import React from "react";
import {
  ManageConsigneeDetails,
  ManageShipperDetails,
  PackageBulkForm,
  PickupDetailsForm,
} from "./Forms";
import { MyButton, MyInput } from "components";
import { getCountryOptions } from "utils";
function FitOrderForm() {
  return (
    <div className={"grid grid-cols-2 gap-10 h-full overflow-y-scroll"}>
      <div className={"flex flex-col gap-5 h-full overflow-y-scroll"}>
        <div className={"flex flex-col gap-2 h-full overflow-y-scroll"}>
          <span className={"text-lg"}>Packages</span>
          <div className={" h-full overflow-y-scroll pb-10"}>
            <PackageBulkForm />
          </div>
        </div>
      </div>
      <div className={"flex flex-col gap-5"}>
        <div
          className={"grid grid-cols-2 items-start gap-5 border p-3 rounded-md"}
        >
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
        <div className={"border rounded-md"}>
          <PickupDetailsForm />
        </div>
        <div className={"flex flex-col gap-2"}>
          <span className={"text-sm"}>Consignee Details</span>
          <ManageConsigneeDetails />
        </div>{" "}
        <div className={"flex flex-col gap-2"}>
          <span className={"text-sm"}>Shipper Details</span>
          <ManageShipperDetails />
        </div>
        <MyButton name={"Next"} htmlType={"submit"} />
      </div>
    </div>
  );
}

export default FitOrderForm;
