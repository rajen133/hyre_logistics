import React from "react";
import { IOrder } from "interfaces";
import moment from "moment/moment";
import OrderDetailItem from "./OrderDetailItem";
import { getOrderCarrierName } from "../helpers";

function OrderDetailsSection({ details }: { details: IOrder }) {
  const carrierName = getOrderCarrierName(details);

  return (
    <div className={"rounded-3xl border border-ash-200 bg-white p-5"}>
      <div className={"mb-4 text-base font-semibold text-primary"}>Order Details</div>
      <div className={"grid grid-cols-1 gap-3 sm:grid-cols-2"}>
        <OrderDetailItem label={"DOX"} value={details?.isDox ? "DOX" : "Non-DOX"} />
        <OrderDetailItem
          label={"Booked Date"}
          value={details?.bookedDate ? moment(details.bookedDate).format("YYYY-MM-DD") : "N/A"}
        />
        <OrderDetailItem label={"Tracking ID"} value={details?.trackingID || "N/A"} />
        <OrderDetailItem
          label={"Forwarding No."}
          value={
            details?.forwardingLink ? (
              <a
                href={details.forwardingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 no-underline hover:text-blue-800 hover:underline"
              >
                {details?.forwardingNumber || "N/A"}
              </a>
            ) : (
              details?.forwardingNumber || "N/A"
            )
          }
          copyableValue={details?.forwardingNumber || "N/A"}
        />
        <OrderDetailItem label={"Service Provider"} value={details?.serviceProvider || "N/A"} />
        <OrderDetailItem label={"Carrier"} value={carrierName || "N/A"} />
      </div>
    </div>
  );
}

export default OrderDetailsSection;
