import React, { useEffect } from "react";
import {
  FITReceiptDetails,
  InvoiceForm,
  ManageConsigneeDetails,
  ManageShipperDetails,
  SourceDestinationCountryForm,
  PackageBulkForm,
  ExtraChargesForm,
  ManageDocuments,
} from "./Forms";
import { MyButton, MyInput } from "components";
import { useFormikContext } from "formik";
import { IOrder } from "interfaces";
import { getEditableFields } from "../helpers";
import { useApiManager } from "hooks";

function FitOrderForm() {
  const { errors, values } = useFormikContext<IOrder>();
  const { carriers, getCarriersHandler } = useApiManager();
  const isConsigneeValid = !errors?.consignee;
  const isShipperValid = !errors?.shipper;
  const uploadedDocumentCount = (values?.media || []).reduce((count, item) => {
    if (typeof item === "string") return item ? count + 1 : count;
    if (!item || typeof item !== "object") return count;

    const documents = Array.isArray(item.documents)
      ? item.documents
      : Array.isArray((item as { document?: string[] }).document)
        ? (item as { document?: string[] }).document || []
        : [];

    return count + documents.filter(Boolean).length;
  }, 0);

  let { isConsigneeEditable, isShipperEditable, canEditPackages } = getEditableFields(
    values?.status
  );
  if (!values?._id) {
    canEditPackages = true;
    isShipperEditable = true;
    isConsigneeEditable = true;
  }

  useEffect(() => {
    getCarriersHandler();
  }, []);

  return (
    <div className={"grid grid-cols-3 gap-5 h-full w-full overflow-scroll "}>
      <div className={"col-span-2 flex flex-col gap-3 w-full h-full  overflow-scroll"}>
        {/*  Order details*/}
        <div className={"bg-white p-4 flex flex-col gap-4 rounded-3xl"}>
          <span className={"text-base font-semibold"}>Order Details</span>
          <div className={"grid grid-cols-3 gap-4"}>
            <MyInput
              inputSize={"large"}
              inputType={"date"}
              label={"Booked Date"}
              name={"bookedDate"}
            />
            <MyInput
              inputSize={"large"}
              inputType={"text"}
              placeholder={"Enter tracking id"}
              label={"Tracking ID"}
              name={"trackingID"}
            />
            <MyInput
              inputSize={"large"}
              inputType={"text"}
              label={"Forwarding No."}
              placeholder={"Enter forwarding no."}
              name={"forwardingNumber"}
            />

            <MyInput
              inputSize={"large"}
              inputType={"text"}
              label={"Forwarding Link"}
              placeholder={"Enter forwarding link"}
              name={"forwardingLink"}
            />

            <MyInput
              inputSize={"large"}
              inputType={"text"}
              label={"Service Provider"}
              placeholder={"Enter service provider"}
              name={"serviceProvider"}
            />
            <MyInput
              inputSize="large"
              inputType="select"
              label="Carrier"
              name="carrier"
              placeholder="Select or type carrier"
              options={carriers?.docs?.map((c) => ({ value: c.name, label: c.name }))}
            />
            <div className={"pt-8"}>
              <MyInput inputType={"checkbox"} label={"Is DOX?"} name={"isDox"} />
            </div>
          </div>
        </div>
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
                  <SourceDestinationCountryForm isDeliveryTypeOptional isFIT />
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
            <div className={"flex flex-col gap-2"}>
              <div className={"flex items-center gap-2"}>
                <span className={"text-base font-semibold leading-none"}>Documents/Attachment</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-black text-base font-semibold text-black pr-[1px]">
                  {uploadedDocumentCount}
                </span>
              </div>
              <ManageDocuments />
            </div>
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

export default FitOrderForm;
