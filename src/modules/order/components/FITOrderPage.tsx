import React from "react";
import {
  FITReceiptDetails,
  InvoiceForm,
  ManageConsigneeDetails,
  ManageShipperDetails,
  SourceDestinationCountryForm,
  PackageBulkForm,
  ExtraChargesForm,
  OrderForm,
} from "./Forms";
import { MyButton, MyInput } from "components";
import { useFormikContext } from "formik";
import { IOrder } from "interfaces";
import { getEditableFields } from "../helpers";

function FITOrderPage() {
  const { errors, values } = useFormikContext<IOrder>();
  const isConsigneeValid = !errors?.consignee;
  const isShipperValid = !errors?.shipper;

  let { isConsigneeEditable, isShipperEditable, canEditPackages } = getEditableFields(
    values?.status
  );
  if (!values?._id) {
    canEditPackages = true;
    isShipperEditable = true;
    isConsigneeEditable = true;
  }

  return (
    <div className={"grid grid-cols-3 gap-5 h-full w-full overflow-scroll "}>
      <div className={"col-span-2 flex flex-col gap-3 w-full h-full  overflow-scroll"}>
        {/*  Order details*/}
        <OrderForm />
        {/*  Parcel Details*/}
        {canEditPackages && <PackageBulkForm fieldName={"itemsVendor"} />}
        {/*Invoice*/}
        <InvoiceForm />
      </div>
      <div className={"flex flex-col gap-3 h-full overflow-scroll"}>
        {/*Shipper details*/}
        {(isShipperEditable || isConsigneeEditable) && (
          <div className={"bg-white p-4 flex flex-col gap-4 rounded-3xl"}>
            {isShipperEditable && (
              <>
                <div className={"flex flex-col gap-2"}>
                  <SourceDestinationCountryForm />
                </div>
                <div className={"flex flex-col gap-2"}>
                  <span className={"text-base font-semibold"}>Shipper/Sender</span>
                  <ManageShipperDetails />
                </div>
              </>
            )}
            {isConsigneeEditable && (
              <div className={"flex flex-col gap-2"}>
                <span className={"text-base font-semibold"}>Receiver/Consignee</span>
                <ManageConsigneeDetails />
              </div>
            )}
          </div>
        )}
        {/*Extra charge form*/}
        {canEditPackages && <ExtraChargesForm />}
        {/*  receipt details*/}
        <FITReceiptDetails />

        <div className={"flex flex-col"}>
          {[!isShipperValid && "Shipper is required", !isConsigneeValid && "Receiver is required"]
            ?.filter((e) => e)
            ?.map((e, key) => (
              <span key={key} className={"text-red-500 text-xs"}>
                * {e}
              </span>
            ))}
        </div>
        <div>
          <MyButton block className={"rounded-full"} name={"Confirm"} htmlType={"submit"} />
        </div>
      </div>
    </div>
  );
}

export default FITOrderPage;
