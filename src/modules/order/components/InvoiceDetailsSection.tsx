import React from "react";
import { IOrder } from "interfaces";
import moment from "moment/moment";
import OrderDetailItem from "./OrderDetailItem";

function InvoiceDetailsSection({ details }: { details: IOrder }) {
  return (
    <div className={"rounded-3xl border border-ash-200 bg-white p-5"}>
      <div className={"mb-4 text-base font-semibold text-primary"}>Invoice Details</div>
      <div className={"grid grid-cols-1 gap-3 sm:grid-cols-2"}>
        <OrderDetailItem
          label={"Invoice Date"}
          value={
            details?.invoice?.invoiceDate
              ? moment(details?.invoice?.invoiceDate).format("YYYY-MM-DD")
              : "N/A"
          }
        />
        <OrderDetailItem
          label={"Invoice Number"}
          value={details?.invoice?.invoiceNumber || "N/A"}
        />
        <OrderDetailItem
          label={"Reference Number"}
          value={details?.invoice?.referenceNumber || "N/A"}
        />
        <OrderDetailItem label={"Invoice Type"} value={details?.invoice?.invoiceType || "N/A"} />
        <OrderDetailItem label={"Currency"} value={details?.invoice?.currency || "N/A"} />
        <OrderDetailItem label={"INCO Term"} value={details?.invoice?.INCOTerms || "N/A"} />
      </div>
    </div>
  );
}

export default InvoiceDetailsSection;
