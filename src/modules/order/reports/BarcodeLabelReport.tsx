import React, { useMemo, useRef } from "react";
import { AppIconType, IOrder, IOrderItems } from "interfaces";
import { MyButton, MyModal } from "components";
import { useReactToPrint } from "react-to-print";
import Barcode from "react-barcode";

function BarcodeLabelReport({ order, onClose }: { order: IOrder; onClose: () => void }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const reactToPrintFn = useReactToPrint({
    contentRef,
  });
  const wayBillNumber = order?.wayBillNumber;

  const labels = useMemo(() => {
    const packages: Pick<IOrderItems, "serialNumber">[] = order?.itemsVendor?.length
      ? order.itemsVendor
      : [{ serialNumber: order?.serialNumber || 1 }];
    const totalPackages = packages.length || 1;

    return packages.flatMap((item, index) => {
      const serialNumber = item.serialNumber || index + 1;

      return Array.from({ length: 4 }, (_, repeatIndex) => ({
        id: `${serialNumber}-${repeatIndex}`,
        label: `${serialNumber}/${totalPackages}`,
      }));
    });
  }, [order?.itemsVendor, order?.serialNumber]);

  const labelPages = useMemo(() => {
    const labelsPerPage = 10;

    return Array.from({ length: Math.ceil(labels.length / labelsPerPage) }, (_, pageIndex) =>
      labels.slice(pageIndex * labelsPerPage, (pageIndex + 1) * labelsPerPage)
    );
  }, [labels]);

  return (
    <MyModal title={"Barcode"} width={"700px"} onCancel={() => onClose()}>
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
          <div ref={contentRef}>
            {labelPages.map((page, pageIndex) => (
              <React.Fragment key={pageIndex}>
                <div
                  className={
                    "mx-auto box-border w-[210mm] max-w-full bg-white px-[12mm] py-[12mm] uppercase"
                  }
                >
                  <div className={"grid grid-cols-2 gap-x-[8mm] gap-y-[6mm]"}>
                    {page.map((label) => (
                      <div
                        key={label.id}
                        className={"flex h-[43mm] flex-col border border-black p-1 text-center"}
                      >
                        <span className={"mb-2 self-end pr-1 text-base font-bold leading-none"}>
                          {label.label}
                        </span>
                        <div className={"flex w-full flex-1 items-center justify-center"}>
                          <Barcode
                            displayValue={false}
                            margin={0}
                            width={1.8}
                            height={70}
                            className={"max-h-[80px] w-full"}
                            value={wayBillNumber}
                          />
                        </div>
                        <span className={"mt-3 text-sm font-semibold leading-none"}>
                          {wayBillNumber}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                {pageIndex + 1 < labelPages.length && <div className={"page-break"} />}
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </MyModal>
  );
}

export default BarcodeLabelReport;
