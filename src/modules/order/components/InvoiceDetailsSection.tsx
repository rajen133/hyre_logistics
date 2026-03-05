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

function InvoiceDetailsSection({ details }: { details: IOrder }) {
  return (
    <div className={"rounded-3xl border border-ash-200 bg-white p-5"}>
      <div className={"mb-4 text-base font-semibold text-primary"}>Invoice Details</div>
      <div className={"grid grid-cols-1 gap-3 sm:grid-cols-2"}>
        <DetailItem
          label={"Invoice Date"}
          value={
            details?.invoice?.invoiceDate
              ? moment(details?.invoice?.invoiceDate).format("YYYY-MM-DD")
              : "N/A"
          }
        />
        <DetailItem label={"Invoice Number"} value={details?.invoice?.invoiceNumber || "N/A"} />
        <DetailItem label={"Reference Number"} value={details?.invoice?.referenceNumber || "N/A"} />
        <DetailItem label={"Invoice Type"} value={details?.invoice?.invoiceType || "N/A"} />
        <DetailItem label={"Currency"} value={details?.invoice?.currency || "N/A"} />
        <DetailItem label={"INCO Term"} value={details?.invoice?.INCOTerms || "N/A"} />
      </div>
    </div>
  );
}

export default InvoiceDetailsSection;
