import React, { useContext, useEffect, useRef, useState } from "react";
import { IconTypeEnum, InvoiceInterface, PaymentInterface } from "interfaces";
import { BoxModal, MyButton, TableComponent } from "components";
import { StudentInvoiceTemplate } from "contents";
import { useReactToPrint } from "react-to-print";
import { InvoiceContext, PaymentContext } from "../context";
import { commaSeparator, getIconHelper } from "utils";
import moment from "moment";

interface PropsInterface {
  invoice: InvoiceInterface;
  onCloseHandler: any;
}

function InvoiceDetailsModel({ invoice, onCloseHandler }: PropsInterface) {
  const invoiceRef = useRef();
  const LeftIcon = getIconHelper(IconTypeEnum.LEFT);
  const handlePrint = useReactToPrint({
    content: () => invoiceRef.current,
  });
  const [payments, setPayments] = useState<PaymentInterface[]>([]);
  const { onPrintHandler } = useContext(InvoiceContext);
  const { getInvoicePaymentHandler } = useContext(PaymentContext);
  useEffect(() => {
    (async () => {
      setPayments([]);
      if (!invoice?.id) return;
      const res = await getInvoicePaymentHandler(invoice?.id);
      setPayments(res);
    })();
  }, [invoice]);
  return (
    <BoxModal
      isFullSize
      title={`Invoice Details | ${invoice?.invoice?.student?.name}`}
      closeHandler={() => onCloseHandler()}
    >
      <div className={"flex flex-col w-full bg-white h-full"}>
        <div className={"flex items-center justify-between p-5 border-b"}>
          <div
            className={"flex items-center gap-5 cursor-pointer"}
            onClick={() => onCloseHandler()}
          >
            <LeftIcon /> <span>Invoice Details</span>
          </div>
          <div>
            <MyButton
              isOutline
              size={"sm"}
              onClick={() => {
                handlePrint();
                onPrintHandler({
                  invoice_ids: [invoice?.id],
                });
              }}
              name={"Print Invoice"}
              iconType={IconTypeEnum.PRINT}
            />
          </div>
        </div>
        <div className={" grid grid-cols-2 h-full "}>
          <div ref={invoiceRef} className={"w-full px-5 pt-10"}>
            <StudentInvoiceTemplate invoice={invoice} />
          </div>
          <div className={"flex flex-col gap-2 pt-10 px-5"}>
            <span>Payment Records</span>
            <TableComponent
              column={[
                {
                  title: "SN.",
                  render(renderData, key) {
                    return <span>{key + 1}</span>;
                  },
                },
                {
                  title: "Paid By",
                  render(renderData: PaymentInterface) {
                    return (
                      <div className={"flex flex-col"}>
                        <span>{renderData?.paid_by?.name}</span>
                        <span className={"text-[12px] text-gray-500"}>
                          {renderData?.paid_by?.contact_number}
                        </span>
                      </div>
                    );
                  },
                },
                {
                  title: "Date",
                  render(renderData: PaymentInterface, key) {
                    return (
                      <div>
                        <span>
                          {moment(renderData?.paid_by?.paid_at).format(
                            "YYYY-MM-DD",
                          )}
                        </span>
                      </div>
                    );
                  },
                },
                {
                  title: "Amount",
                  render(renderData: PaymentInterface, key) {
                    return (
                      <span>
                        Rs.
                        {renderData?.amount}
                      </span>
                    );
                  },
                },
              ]}
              footer={[
                {
                  column_index: 2,
                  render() {
                    return <span>Total Payment</span>;
                  },
                },
                {
                  column_index: 4,
                  render(renderData: PaymentInterface[]) {
                    return (
                      <span>
                        Rs.{" "}
                        {commaSeparator(
                          renderData?.reduce(
                            (acc, curr) => acc + curr?.amount,
                            0,
                          ),
                        ) || 0}
                      </span>
                    );
                  },
                },
              ]}
              dataSource={payments}
            />
          </div>
        </div>
      </div>
    </BoxModal>
  );
}

export default InvoiceDetailsModel;
