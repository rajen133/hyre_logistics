import React, { useContext, useRef } from "react";
import { BoxModal, MyButton } from "components";
import {
  capitalizeAfterSpace,
  commaSeparator,
  convertNumberToWordHandler,
} from "utils";
import { AppContext, OptionContext } from "context";
import {
  FiscalMonthEnum,
  IconTypeEnum,
  PaymentInterface,
  PaymentMethodEnum,
} from "interfaces";
import { useReactToPrint } from "react-to-print";
import moment from "moment";
import { getInvoicePaymentAmountDetails } from "../helpers";

interface PropsInterface {
  closeHandler(): any;
  paymentDetails: PaymentInterface;
}
function PaymentBillModel({ closeHandler, paymentDetails }: PropsInterface) {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const {
    optionObjects: { yearOptionsObject, gradeOptionsObject },
  } = useContext(OptionContext);
  const billRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => billRef.current,
  });
  const PaymentDate = moment(paymentDetails?.created_at).format("YYYY-MM-DD");
  const ReceiptNo = paymentDetails?.receipt_no || "-";
  const FiscalYear = yearOptionsObject?.[paymentDetails?.year_id]?.name;
  const Month = capitalizeAfterSpace(FiscalMonthEnum?.[paymentDetails?.month]);
  const StudentDetails = {
    name: paymentDetails?.invoice?.invoice?.student?.name || "-",
    id: paymentDetails?.invoice?.invoice?.student?.id || "-",
    grade:
      gradeOptionsObject[paymentDetails?.invoice?.invoice?.student?.grade_id]
        ?.name,
    roll_no: paymentDetails?.invoice?.invoice?.student?.roll_no || "-",
  };
  const Remarks = paymentDetails?.paid_by?.remarks || "-";
  const { invoiceAmount } = getInvoicePaymentAmountDetails(
    paymentDetails?.invoice,
  );
  const amountDetails = {
    invoiceAmount: invoiceAmount,
    dueAmount: paymentDetails?.remaining_amount,
    paidAmount: paymentDetails?.amount,
  };

  const PaymentTypeRemarks = (() => {
    if (paymentDetails?.paid_by?.payment_method === PaymentMethodEnum.BANK) {
      return "Online Payment";
    }
    return "Cash Payment";
  })();
  return (
    <BoxModal width={940} title={"Payment Bill"} closeHandler={closeHandler}>
      <>
        <div className={"border-b-2 mb-2 pb-2"}>
          <MyButton
            size={"sm"}
            colorType={"blue"}
            name={"Print"}
            onClick={handlePrint}
            iconType={IconTypeEnum.PRINT}
          />
        </div>
        <div className={"flex items-center justify-center"}>
          <div
            ref={billRef}
            className={"flex flex-col gap-2 text-[14px] w-[850px]"}
          >
            <div className={" flex flex-col items-center justify-center mb-4"}>
              <img
                alt={"school"}
                className={"  w-[50px] h-[50px] object-cover"}
                src={profileDetails?.tenant?.logo}
              />
              <div className={"flex flex-col items-center"}>
                <span className={"text-[18px]"} style={{ fontWeight: 800 }}>
                  {profileDetails?.tenant?.name}
                </span>
                <span className={"text-[18px] font-medium"}>
                  {profileDetails?.tenant?.address}
                </span>
              </div>
            </div>
            <div className={"flex justify-between items-center"}>
              <div>Paid Date: {PaymentDate}</div>
              <div className={"font-displaySemiBold"}>Payment Receipt</div>
              <div>Receipt No.: {ReceiptNo} </div>
            </div>
            <div
              className={"border-[1px] p-2 border-black grid grid-cols-3 gap-1"}
            >
              <div className={"min-w-[200px]"}>
                Student ID: {StudentDetails?.id}
              </div>
              <div className={"min-w-[200px]"}>Fiscal Year: {FiscalYear}</div>
              <div className={"min-w-[200px]"}>Month: {Month}</div>
              <div>Student Name: {StudentDetails?.name}</div>
              <div>Roll No.: {StudentDetails?.roll_no}</div>
              <div>Grade: {StudentDetails?.grade}</div>
            </div>
            <div className={"flex justify-between gap-2"}>
              <div>
                <div className={"border-[1px] border-black min-w-[350px]"}>
                  <div
                    className={
                      "text-center font-displaySemiBold border-b-[1px] border-black"
                    }
                  >
                    Account
                  </div>
                  <div>
                    <div
                      className={
                        "grid grid-cols-2 border-b-[1px] border-black "
                      }
                    >
                      <div className={"px-2"}>Total Amount</div>
                      <div
                        className={"border-l-[1px] border-black text-center"}
                      >
                        Rs.{" "}
                        {commaSeparator(amountDetails?.invoiceAmount) || "0"}
                      </div>
                    </div>
                    <div
                      className={
                        "grid grid-cols-2 border-b-[2px] border-black "
                      }
                    >
                      <div className={"px-2"}>Paid Amount</div>
                      <div
                        className={"border-l-[1px] border-black text-center"}
                      >
                        Rs. {commaSeparator(amountDetails?.paidAmount) || "0"}
                      </div>
                    </div>
                    <div className={"grid grid-cols-2 "}>
                      <div className={"px-2"}>Remaining Amount</div>
                      <div
                        className={"border-l-[1px] border-black text-center"}
                      >
                        Rs. {commaSeparator(amountDetails?.dueAmount) || "0"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"border-[1px] border-black min-w-[200px]"}>
                <div
                  className={
                    "font-displaySemiBold text-center border-b-[1px] border-black"
                  }
                >
                  Payment Type
                </div>
                <div className={"text-center"}>{PaymentTypeRemarks}</div>
              </div>
            </div>
            <div>
              Paid Amount:{" "}
              <span className={"font-displaySemiBold"}>
                Rs. {commaSeparator(amountDetails?.paidAmount) || "0"}
              </span>
            </div>
            {amountDetails?.paidAmount && (
              <div>
                <span>In word: </span>
                <span className={"font-displaySemiBold"}>
                  {convertNumberToWordHandler(amountDetails?.paidAmount)}
                </span>
              </div>
            )}
            <div
              className={
                "flex justify-between border-t-[1px] border-black pt-4"
              }
            >
              {Remarks ? (
                <div className={""}>
                  Remarks: <span>{Remarks}</span>
                </div>
              ) : (
                <div></div>
              )}
              <div className={"text-center"}>
                <span>Admin</span>
                <div className={"border-t-[1px] border-black w-[200px]"}>
                  Approved By
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    </BoxModal>
  );
}

export default PaymentBillModel;
