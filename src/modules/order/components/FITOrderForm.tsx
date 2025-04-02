import React, { useEffect, useMemo } from "react";
import {
  FITBillingForm,
  InvoiceForm,
  ManageConsigneeDetails,
  ManageShipperDetails,
  PickupDetailsForm,
  SourceDestinationCountryForm,
  VendorPackageBulkForm,
} from "./Forms";
import { MyFormSubmitButton, MyInput } from "components";
import { getCountryOptions } from "utils";
import { useApiManager } from "hooks";
import { useFormikContext } from "formik";
import { IOrder } from "interfaces";

function FitOrderForm() {
  const { getCourierCountryHandler } = useApiManager();
  useEffect(() => {
    getCourierCountryHandler();
  }, []);

  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-3 gap-x-4 gap-y-2"}>
        <MyInput inputType={"date"} label={"Booked Date"} name={"bookedDate"} />
        <MyInput
          inputType={"text"}
          placeholder={"Enter tracking id"}
          label={"Tracking ID"}
          name={"trackingID"}
        />
        <MyInput
          inputType={"text"}
          label={"Forwarding No."}
          placeholder={"Enter forwarding no."}
          name={"forwardingNumber"}
        />
        <MyInput
          inputType={"text"}
          label={"Service Provider"}
          placeholder={"Enter service provider"}
          name={"serviceProvider"}
        />
        <MyInput
          placeholder={"Enter carrier"}
          label={"Carrier"}
          name={"carrier"}
        />
        <div className={"mt-10"}>
          <MyInput inputType={"checkbox"} label={"Is DOX?"} name={"isDox"} />
        </div>
      </div>
      <VendorPackageBulkForm />
      <InvoiceForm />

      <div
        className={
          "bg-black text-white  flex items-center justify-between p-2 px-4 rounded-t-lg"
        }
      >
        <span>Order Consignment & Billing Details</span>
      </div>
      <div className={"grid grid-cols-2 gap-5 p-5 py-3"}>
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
        <div className={"flex flex-col gap-2"}>
          <SourceDestinationCountryForm />
          <FITBillingForm />
        </div>
      </div>
    </div>
  );
}

export default FitOrderForm;
