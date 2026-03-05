import React from "react";
import { IOrder } from "interfaces";
import moment from "moment/moment";

const DetailItem = ({ label, value }: { label: string; value: React.ReactNode }) => {
  return (
    <div className={"flex flex-col gap-1 rounded-xl border border-ash-100 bg-ash-50/40 p-3"}>
      <span className={"text-[11px] font-medium uppercase tracking-wide text-ash-500"}>
        {label}
      </span>
      <div className={"text-sm font-medium text-gray-800"}>{value}</div>
    </div>
  );
};

function OrderDetailsSection({ details }: { details: IOrder }) {
  return (
    <div className={"rounded-3xl border border-ash-200 bg-white p-5"}>
      <div className={"mb-4 text-base font-semibold text-primary"}>Order Details</div>
      <div className={"grid grid-cols-1 gap-3 sm:grid-cols-2"}>
        <DetailItem label={"DOX"} value={details?.isDox ? "DOX" : "Non-DOX"} />
        <DetailItem
          label={"Booked Date"}
          value={details?.bookedDate ? moment(details.bookedDate).format("YYYY-MM-DD") : "N/A"}
        />
        <DetailItem label={"Tracking ID"} value={details?.trackingID || "N/A"} />
        <DetailItem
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
        />
        <DetailItem label={"Service Provider"} value={details?.serviceProvider || "N/A"} />
        <DetailItem label={"Carrier"} value={details?.carrier || "N/A"} />
      </div>
    </div>
  );
}

export default OrderDetailsSection;
