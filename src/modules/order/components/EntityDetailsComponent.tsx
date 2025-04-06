import { AppIconType, IOrder, UserType } from "interfaces";
import React, { useState } from "react";
import { MyTab } from "components";
import { getIconsHandler } from "utils";
import { PackageEditComponent } from "./index";
import { getEditableFields } from "../helpers";
import moment from "moment";
import { useAuthorization } from "hooks";

const EntityDetailsComponent = ({
  details,
  viewable,
}: {
  details: IOrder;
  viewable?: boolean;
}) => {
  const CheckIcon = getIconsHandler(AppIconType.CHECK);
  const { currentRole } = useAuthorization();
  const isUser = currentRole === UserType.USER;
  const [active, setActive] = useState<
    "consignee" | "user" | "shipper" | "pickupAgent" | "order" | "invoice"
  >(isUser ? "consignee" : "user");

  const showPickupAgentInfo =
    getEditableFields(details?.status)?.showPickupAgentInfo &&
    (details?.pickupAgent?.name || details?.pickupAgent?.vendor);

  const Details = () => {
    let DisplayDetails = {};
    switch (active) {
      case "order":
        DisplayDetails = {
          DOX: details?.isDox ? "DOX" : "Non-DOX",
          "Booked Date": moment(details?.bookedDate).format("YYYY-MM-DD"),
          "Tracking ID": details?.trackingID || "N/A",
          "Forwarding No.": details?.forwardingNumber || "N/A",
          "Service Provider": details?.serviceProvider || "N/A",
          Carrier: details?.carrier || "N/A",
        };
        break;
      case "invoice":
        DisplayDetails = {
          "Invoice Date": moment(details?.invoice?.invoiceDate).format(
            "YYYY-MM-DD",
          ),
          "Invoice Number": details?.invoice?.invoiceNumber || "N/A",
          "Reference Number": details?.invoice?.referenceNumber || "N/A",
          "Invoice Type": details?.invoice?.invoiceType || "N/A",
          Currency: details?.invoice?.currency || "N/A",
          "INCO Terms": details?.invoice?.INCOTerms || "N/A",
          Note: details?.invoice?.note || "N/A",
        };
        break;
      case "user":
        DisplayDetails = {
          Name: `${details?.customer?.name?.first || ""} ${details?.customer?.name?.last || ""}`,
          Phone: details?.customer?.phone || "N/A",
          Email: details?.customer?.email || "N/A",
        };
        break;
      case "shipper":
        DisplayDetails = {
          Name: details?.shipper?.name || "N/A",
          Phone: details?.shipper?.phone || "N/A",
          Email: details?.shipper?.email || "N/A",
          Address: details?.shipper?.address || "N/A",
          Landmark: details?.shipper?.landmark || "N/A",
        };
        break;
      case "consignee":
        DisplayDetails = {
          Name: details?.consignee?.name || "N/A",
          Email: details?.consignee?.email || "N/A",
          Phone: details?.consignee?.phone || "N/A",
          "Secondary phone": details?.consignee?.secondaryPhone || "N/A",
          Street: details?.consignee?.address?.street || "N/A",
          City: details?.consignee?.address?.city || "N/A",
          County: details?.consignee?.address?.county || "N/A",
          "Postal Code": details?.consignee?.address?.postalCode || "N/A",
        };
        break;
      case "pickupAgent":
        DisplayDetails = {
          Vendor: details?.pickupAgent?.vendor?.legalName || "N/A",
          Name: details?.pickupAgent?.name || "N/A",
          Phone: details?.pickupAgent?.phone || "N/A",
          Email: details?.pickupAgent?.email || "N/A",
          Remarks: details?.pickupAgent?.remarks || "N/A",
        };
        break;
    }

    return (
      <div className={"flex flex-col gap-2"}>
        {active !== "user" && !viewable && (
          <div className={"flex justify-end"}>
            <PackageEditComponent
              editType={
                active == "shipper"
                  ? "shipper"
                  : active == "consignee"
                    ? "consignee"
                    : "pickupAgent"
              }
              details={details}
            />
          </div>
        )}
        {Object.keys(DisplayDetails).map((key) => {
          const Value = DisplayDetails[key];
          return (
            <div
              className={"grid grid-cols-[120px_1fr] gap-2 text-[14px]"}
              key={key}
            >
              <span className={"text-gray-400"}>{key}</span>
              <span>{Value}</span>
            </div>
          );
        })}
      </div>
    );
  };
  return (
    <>
      <div className={"flex flex-col gap-5 bg-white p-2 rounded-md"}>
        <div className={"flex items-center justify-between"}>
          {details?.isSelfDrop ? (
            <div className={"flex items-center gap-2"}>
              <div
                className={"bg-blue-500 text-white p-1 rounded-md text-[12px]"}
              >
                <CheckIcon />
              </div>
              <span className={"text-sm "}>Self drop-off at courier</span>
            </div>
          ) : (
            <div className={"flex flex-col gap-1"}>
              <span className={"text-sm text-gray-500"}> Pickup time:</span>
              <span>
                {moment(details?.pickupTimeSlot).format("YYYY-MM-DD hh:mm A") ||
                  "N/A"}
              </span>
            </div>
          )}
          <PackageEditComponent editType={"pickupDetails"} details={details} />
        </div>
        <div className={"flex flex-col gap-1"}>
          <span className={"text-sm text-gray-500"}>Special Instruction</span>
          <span>{details?.specialInstructionByCustomer || "N/A"}</span>
        </div>
      </div>
      <div className={"bg-white p-2 rounded-md"}>
        <MyTab
          activeTab={active}
          setActiveTab={(val: any) => setActive(val)}
          tabs={[
            !isUser && {
              key: "order",
              label: "Order info",
            },
            !isUser &&
              details?.invoice?.items?.length > 0 && {
                key: "invoice",
                label: "Invoice info",
              },
            !isUser && {
              key: "user",
              label: "User info",
            },
            {
              key: "consignee",
              label: "Consignee info",
            },
            {
              key: "shipper",
              label: "Shipper info",
            },
            showPickupAgentInfo && {
              key: "pickupAgent",
              label: "Pickup agent info",
            },
          ]}
        />
        {Details()}
      </div>
    </>
  );
};
export default EntityDetailsComponent;
