import React, { Suspense, lazy, useState } from "react";
import { getIconsHandler } from "utils";
import { AppIconType, IOrder } from "interfaces";

const AddressLabelReport = lazy(() => import("../../reports/AddressLabelReport"));
const BarcodeLabelReport = lazy(() => import("../../reports/BarcodeLabelReport"));
const BoxLabelReport = lazy(() => import("../../reports/BoxLabelReport"));
const InvoiceReport = lazy(() => import("../../reports/InvoiceReport"));
const WayBillReport = lazy(() => import("../../reports/WayBillReport"));

type ReportsCardsProps = {
  details: IOrder;
};

const ReportsCards = ({ details }: ReportsCardsProps) => {
  const ReportIcon = getIconsHandler(AppIconType.RECEIPT);
  const ParcelIcon = getIconsHandler(AppIconType.PARCEL);
  const TransferIcon = getIconsHandler(AppIconType.TRANSFER);
  const SendIcon = getIconsHandler(AppIconType.SEND);
  const BarcodeIcon = getIconsHandler(AppIconType.BARCODE);
  const [showInvoice, setInvoice] = useState(false);
  const [showWaybill, setWaybill] = useState(false);
  const [showBoxLabel, setBoxLabel] = useState(false);
  const [showAddressLabel, setAddressLabel] = useState(false);
  const [showBarcodeLabel, setBarcodeLabel] = useState(false);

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
    {
      title: "Barcode",
      onClick: () => {
        setBarcodeLabel(true);
      },
      Icon: BarcodeIcon,
    },
  ];

  return (
    <>
      <div className={"rounded-3xl border border-ash-200 bg-white p-5"}>
        <div className={"mb-4 text-base font-semibold text-primary"}>Reports</div>
        <div className={"grid grid-cols-2 gap-4 text-gray-500 sm:grid-cols-5"}>
          {labels?.map((entry) => {
            const Icon = entry?.Icon;
            return (
              <div
                key={entry?.title}
                onClick={() => entry?.onClick()}
                className={
                  "flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-ash-100 p-3 transition-colors hover:bg-ash-50"
                }
              >
                <div className={"rounded-full bg-ash-50 p-2 text-xl text-primary"}>
                  <Icon />
                </div>
                <span
                  className={
                    "max-w-full overflow-hidden text-ellipsis whitespace-nowrap text-xs font-medium text-primary sm:text-sm"
                  }
                >
                  {entry?.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <Suspense fallback={null}>
        {showInvoice && <InvoiceReport order={details} onClose={() => setInvoice(false)} />}
        {showWaybill && <WayBillReport order={details} onClose={() => setWaybill(false)} />}
        {showBoxLabel && <BoxLabelReport order={details} onClose={() => setBoxLabel(false)} />}
        {showAddressLabel && (
          <AddressLabelReport order={details} onClose={() => setAddressLabel(false)} />
        )}
        {showBarcodeLabel && (
          <BarcodeLabelReport order={details} onClose={() => setBarcodeLabel(false)} />
        )}
      </Suspense>
    </>
  );
};

export default ReportsCards;
