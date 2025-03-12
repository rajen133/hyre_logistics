import { AppIconType, IOrder } from "interfaces";
import React, { useState } from "react";
import { MyTab } from "components";
import { getIconsHandler } from "utils";

const EntityDetailsComponent = ({ details }: { details: IOrder }) => {
  const CheckIcon = getIconsHandler(AppIconType.CHECK);
  const [active, setActive] = useState<"consignee" | "user" | "shipper">(
    "user",
  );

  const Details = () => {
    let DisplayDetails = {};
    switch (active) {
      case "user":
        DisplayDetails = {
          Name: `${details?.customer?.name?.first || ""} ${details?.customer?.name?.last || ""}`,
          "User name": details?.customer?.username || "N/A",
          Phone: details?.customer?.phone || "N/A",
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
          Country: details?.consignee?.country || "N/A",
        };
        break;
    }

    return (
      <div className={"flex flex-col gap-2"}>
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
    <div className={"bg-white p-2"}>
      <div>
        {details?.isSelfDrop ? (
          <span className={"text-sm text-red-500"}>Self drop by customer</span>
        ) : (
          <div className={"flex flex-col gap-1"}>
            <span className={"text-sm text-gray-500"}> Pickup time:</span>
            <span>{details?.pickupTimeSlot || "N/A"}</span>
            {/*  TODO: verify it*/}
          </div>
        )}
      </div>
      <MyTab
        activeTab={active}
        setActiveTab={(val: any) => setActive(val)}
        tabs={[
          {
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
        ]}
      />
      {Details()}
    </div>
  );
};
export default EntityDetailsComponent;
