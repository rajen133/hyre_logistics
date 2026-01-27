import React, { useState } from "react";
import { getIconsHandler } from "utils";
import { AppIconType, IOrder } from "interfaces";
import { AddressLabelReport, BoxLabelReport, InvoiceReport, WayBillReport } from "../../reports";

type ReportsCardsProps = {
  details: IOrder;
};

const ReportsCards = ({ details }: ReportsCardsProps) => {
  const ReportIcon = getIconsHandler(AppIconType.RECEIPT);
  const ParcelIcon = getIconsHandler(AppIconType.PARCEL);
  const TransferIcon = getIconsHandler(AppIconType.TRANSFER);
  const SendIcon = getIconsHandler(AppIconType.SEND);
  const [showInvoice, setInvoice] = useState(false);
  const [showWaybill, setWaybill] = useState(false);
  const [showBoxLabel, setBoxLabel] = useState(false);
  const [showAddressLabel, setAddressLabel] = useState(false);

  const labels = [
    {
      title: "Invoice",
      onClick: () => {
        setInvoice(true);
      },
      Icon: ReportIcon,
    },
    {
      title: "Waybill",
      onClick: () => {
        setWaybill(true);
      },
      Icon: TransferIcon,
    },
    {
      title: "Box Label",
      onClick: () => {
        setBoxLabel(true);
      },
      Icon: ParcelIcon,
    },
    {
      title: "Address Label",
      onClick: () => {
        setAddressLabel(true);
      },
      Icon: SendIcon,
    },
  ];

  return (
    <>
      <div className={"p-4 grid grid-cols-4 rounded-3xl bg-white text-gray-500"}>
        {labels?.map((entry) => {
          const Icon = entry?.Icon;
          return (
            <div
              key={entry?.title}
              onClick={() => entry?.onClick()}
              className={"flex flex-col items-center gap-1"}
            >
              <div
                className={
                  "bg-ash-50 hover:bg-ash-100 cursor-pointer rounded-full p-2 text-xl text-blue-500"
                }
              >
                <Icon />
              </div>
              <span className={"text-xs"}>{entry?.title}</span>
            </div>
          );
        })}
      </div>
      {showInvoice && <InvoiceReport order={details} onClose={() => setInvoice(false)} />}
      {showWaybill && <WayBillReport order={details} onClose={() => setWaybill(false)} />}
      {showBoxLabel && <BoxLabelReport order={details} onClose={() => setBoxLabel(false)} />}
      {showAddressLabel && (
        <AddressLabelReport order={details} onClose={() => setAddressLabel(false)} />
      )}
    </>
  );
};

export default ReportsCards;
