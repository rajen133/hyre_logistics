import React from "react";
import {
  FITBillingForm,
  InvoiceForm,
  ManageConsigneeDetails,
  ManageShipperDetails,
  SourceDestinationCountryForm,
  VendorPackageBulkForm,
} from "./Forms";
import { MyInput } from "components";

function FitOrderForm() {
  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-4 gap-x-4 gap-y-4"}>
        <MyInput
          inputSize={"middle"}
          inputType={"date"}
          label={"Booked Date"}
          name={"bookedDate"}
        />
        <MyInput
          inputSize={"middle"}
          inputType={"text"}
          placeholder={"Enter tracking id"}
          label={"Tracking ID"}
          name={"trackingID"}
        />
        <MyInput
          inputSize={"middle"}
          inputType={"text"}
          label={"Forwarding No."}
          placeholder={"Enter forwarding no."}
          name={"forwardingNumber"}
        />
        <MyInput
          inputSize={"middle"}
          inputType={"text"}
          label={"Service Provider"}
          placeholder={"Enter service provider"}
          name={"serviceProvider"}
        />
        <MyInput
          inputSize={"middle"}
          placeholder={"Enter carrier"}
          label={"Carrier"}
          name={"carrier"}
        />
        <SourceDestinationCountryForm />
      </div>
      <div className={"flex gap-5 justify-end"}>
        <MyInput inputType={"checkbox"} label={"Is DOX?"} name={"isDox"} />
      </div>

      <VendorPackageBulkForm fieldName={"itemsVendor"} />
      <div className={"grid grid-cols-[400px_auto_500px] gap-5"}>
        <div className={"flex flex-col gap-2"}>
          <div className={"flex flex-col gap-2"}>
            <span className={"text-sm"}>Consignee Details</span>
            <ManageConsigneeDetails />
          </div>
          <div className={"flex flex-col gap-2"}>
            <span className={"text-sm"}>Shipper Details</span>
            <ManageShipperDetails />
          </div>
        </div>
        <div></div>
        <div className={"flex flex-col gap-2"}>
          <FITBillingForm />
        </div>
      </div>
      <InvoiceForm />
    </div>
  );
}

export default FitOrderForm;
