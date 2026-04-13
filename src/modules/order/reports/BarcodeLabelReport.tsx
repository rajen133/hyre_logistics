import React, { useMemo, useRef } from "react";
import { AppIconType, IOrder, IOrderItems } from "interfaces";
import { MyButton, MyModal } from "components";
import { useReactToPrint } from "react-to-print";
import Barcode from "react-barcode";

const barcodeCopiesPerParcel = 4;
const totalBarcodeShownInPerPage = 4;
const previewScale = 0.5;
const sheetWidthMm = 277;
const sheetHeightMm = 190;
const pagePaddingXmm = 8;
const pagePaddingYmm = 8;
const labelGapMm = 8;
const labelWidthMm = (sheetWidthMm - pagePaddingXmm * 2 - labelGapMm) / 2;
const labelHeightMm = (sheetHeightMm - pagePaddingYmm * 2 - labelGapMm) / 2;

function BarcodeLabelReport({ order, onClose }: { order: IOrder; onClose: () => void }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const reactToPrintFn = useReactToPrint({
    contentRef,
    documentTitle: `Barcode Report | ${order?.wayBillNumber || "Waybill"} | Hyre`,
    pageStyle: `
      @page {
        size: A4 landscape;
        margin: 0;
      }

      @media print {
        html,
        body {
          margin: 0 !important;
          padding: 0 !important;
          overflow: visible !important;
        }

        .barcode-print-root {
          width: ${sheetWidthMm}mm !important;
          margin: 0 auto !important;
          padding: 0 !important;
          background: transparent !important;
          border-radius: 0 !important;
          overflow: visible !important;
          transform: none !important;
        }

        .barcode-page {
          width: ${sheetWidthMm}mm !important;
          height: ${sheetHeightMm}mm !important;
          box-sizing: border-box !important;
          break-inside: avoid;
          page-break-inside: avoid;
          overflow: hidden;
          margin: 0 auto !important;
          box-shadow: none !important;
        }

      }
    `,
  });
  const wayBillNumber = order?.wayBillNumber;

  const labels = useMemo(() => {
    const packages: Pick<IOrderItems, "serialNumber">[] = order?.itemsVendor?.length
      ? order.itemsVendor
      : [{ serialNumber: order?.serialNumber || 1 }];
    const totalPackages = packages.length || 1;

    return packages.flatMap((item, index) => {
      const serialNumber = item.serialNumber || index + 1;

      return Array.from({ length: barcodeCopiesPerParcel }, (_, repeatIndex) => ({
        id: `${serialNumber}-${repeatIndex}`,
        serialNumber,
        totalPackages,
      }));
    });
  }, [order?.itemsVendor, order?.serialNumber]);

  const labelPages = useMemo(() => {
    return Array.from(
      { length: Math.ceil(labels.length / totalBarcodeShownInPerPage) },
      (_, pageIndex) =>
        labels.slice(
          pageIndex * totalBarcodeShownInPerPage,
          (pageIndex + 1) * totalBarcodeShownInPerPage
        )
    );
  }, [labels]);
  const previewHeightMm = labelPages.length * sheetHeightMm * previewScale;

  return (
    <MyModal title={"Barcode"} width={"620px"} onCancel={() => onClose()}>
      <div className={"flex flex-col gap-4"}>
        <div className={"flex justify-end"}>
          <MyButton
            size={"small"}
            variant={"outlined"}
            name={"Print"}
            iconType={AppIconType.PRINT}
            disabled={!wayBillNumber}
            onClick={() => void reactToPrintFn()}
          />
        </div>

        {!wayBillNumber ? (
          <div className={"rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600"}>
            Waybill number is missing. Barcode cannot be generated for this order.
          </div>
        ) : (
          <div className={"overflow-auto rounded-2xl bg-slate-100 p-4 pb-8"}>
            <div
              style={{
                width: `${sheetWidthMm * previewScale}mm`,
                height: `${previewHeightMm}mm`,
              }}
            >
              <div
                ref={contentRef}
                className={"barcode-print-root"}
                style={{
                  transform: `scale(${previewScale})`,
                  transformOrigin: "top left",
                }}
              >
                {labelPages.map((page, pageIndex) => (
                  <div
                    key={pageIndex}
                    className={"barcode-page box-border bg-white uppercase"}
                    style={{
                      padding: `${pagePaddingYmm}mm ${pagePaddingXmm}mm`,
                      breakBefore: pageIndex === 0 ? "auto" : "page",
                      pageBreakBefore: pageIndex === 0 ? "auto" : "always",
                    }}
                  >
                    <div
                      className={"grid h-full"}
                      style={{
                        gridTemplateColumns: `repeat(2, ${labelWidthMm}mm)`,
                        gridTemplateRows: `repeat(2, ${labelHeightMm}mm)`,
                        columnGap: `${labelGapMm}mm`,
                        rowGap: `${labelGapMm}mm`,
                      }}
                    >
                      {page.map((label) => (
                        <div
                          key={label.id}
                          className={
                            "relative flex flex-col overflow-hidden border border-black text-center"
                          }
                          style={{
                            width: `${labelWidthMm}mm`,
                            height: `${labelHeightMm}mm`,
                            padding: "3mm 3mm 2.5mm",
                          }}
                        >
                          <span
                            className={"self-end text-5xl font-bold leading-none"}
                            style={{ marginBottom: "1mm" }}
                          >
                            {label.serialNumber}/{label.totalPackages}
                          </span>
                          <div
                            className={"flex w-full flex-1 items-center justify-center"}
                            style={{ padding: "2mm 0 0mm" }}
                          >
                            <Barcode
                              displayValue={false}
                              margin={0}
                              width={3.35}
                              height={140}
                              className={"w-full"}
                              value={wayBillNumber}
                            />
                          </div>
                          <span
                            className={
                              "truncate whitespace-nowrap text-5xl font-bold leading-none tracking-[0.2em]"
                            }
                            style={{ marginTop: "0.5mm", marginBottom: "1.5mm" }}
                          >
                            {wayBillNumber}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </MyModal>
  );
}

export default BarcodeLabelReport;
