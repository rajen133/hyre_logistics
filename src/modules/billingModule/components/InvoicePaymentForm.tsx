import React, { useContext, useEffect, useMemo, useState } from "react";
import { useFormikContext } from "formik";

import {
  MyButton,
  MySelectField,
  MyTextField,
  TableComponent,
} from "components";
import { AppContext, OptionContext } from "context";
import {
  capitalizeAfterSpace,
  commaSeparator,
  decodeBankOptionsHandler,
  decodeYearOptionsHandler,
  FiscalMonthConstant,
  getFiscalMonthOptionHandler,
  getPaymentMethodHandler,
} from "utils";
import {
  PaymentInterface,
  PaymentMethodEnum,
  TableColumnInterface,
  YearTypeEnum,
} from "interfaces";
import { StudentInvoiceTemplate } from "contents";
import moment from "moment";

import { InvoiceAlongWithPaymentInterface } from "../interfaces";
import { PaymentContext } from "../context";
import { getInvoicePaymentAmountDetails } from "../helpers";

function InvoicePaymentForm() {
  const {
    options: { yearOptions },
    optionObjects: { yearOptionsObject, feeCategoryOptionsObject },
  } = useContext(OptionContext);
  const { getInvoiceAlongWithPaymentHandler } = useContext(PaymentContext);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const { values, setFieldValue, isSubmitting } =
    useFormikContext<PaymentInterface>();
  const [invoice, setInvoice] = useState<InvoiceAlongWithPaymentInterface[]>(
    [],
  );
  useEffect(() => {
    (async () => {
      if (values?.months?.length < 1 || !values?.year_id) {
        setInvoice([]);
        return;
      }
      if (values?.year_id && values?.student_id && values?.grade_id) {
        setLoadingState(true);
        const data = await getInvoiceAlongWithPaymentHandler(
          values?.year_id,
          values?.student_id,
          values?.months,
          {
            level_id: values?.level_id,
            stream_id: values?.stream_id,
            grade_id: values?.grade_id,
          },
        );
        setInvoice(data);
        setLoadingState(false);
      }
    })();
  }, [
    values?.grade_id,
    values?.year_id,
    values?.student_id,
    values?.months,
    isSubmitting,
  ]);

  const selectedInvoiceDetails = useMemo(() => {
    return invoice?.find((e) => e?.id == values?.invoice_no);
  }, [values?.invoice_no]);
  const amountDetails = useMemo(() => {
    return getInvoicePaymentAmountDetails(selectedInvoiceDetails);
  }, [selectedInvoiceDetails]);
  return (
    <div
      className={"grid grid-cols-2 gap-4 h-full overflow-y-scroll hideScroll"}
    >
      <div className={"col-span-1 h-full overflow-y-scroll"}>
        <div className={"flex flex-col gap-2"}>
          <div className={"grid grid-cols-3  items-start gap-2"}>
            <MySelectField
              inputSize={"sm"}
              option={{
                selectOptions: decodeYearOptionsHandler(
                  yearOptions,
                  YearTypeEnum.FISCAL,
                ),
              }}
              name={"year_id"}
              label={"Fiscal Year"}
              isRequired
            />{" "}
            <div className={"col-span-2"}>
              <MySelectField
                inputSize={"sm"}
                option={{
                  selectOptions: getFiscalMonthOptionHandler(),
                }}
                name={"months"}
                label={"Fiscal Months"}
                isRequired
              />
            </div>
          </div>
          <div
            className={
              "bg-gray-100 text-[10px] p-1 px-2 rounded-sm text-red-500"
            }
          >
            Select invoice to pay
          </div>
          <div className={"flex flex-col"}>
            {invoice?.map((invoice, key) => {
              return <InvoiceDetailsCard invoice={invoice} key={key} />;
            })}
          </div>
        </div>
      </div>
      <div
        className={
          "col-span-1 border-l-[1px] border-gray-100 h-full overflow-y-scroll px-4"
        }
      >
        {selectedInvoiceDetails && (
          <div className={"flex flex-col gap-2"}>
            <span className={"font-displaySemiBold text-[16px]"}>
              Proceed for payment{" "}
            </span>
            <div
              className={
                "flex items-center gap-10 bg-gray-50 rounded-md p-2 text-[12px]"
              }
            >
              <span>
                Fiscal Year:{" "}
                {yearOptionsObject[selectedInvoiceDetails?.year_id]?.name}
              </span>
              <span>
                Month: {FiscalMonthConstant[selectedInvoiceDetails?.month]}
              </span>
            </div>
            <div className={"flex flex-col gap-1 bg-gray-100 rounded-md p-2"}>
              <div
                className={
                  "flex flex-col items-center border-b-[2px] py-2 border-dotted"
                }
              >
                <span className={"font-displaySemiBold text-[14px]"}>
                  Rs. {commaSeparator(amountDetails?.payableAmount)}
                </span>
                <span className={"text-gray-500 text-[12px]"}>
                  Total Payable Amount
                </span>
              </div>
              <div className={"flex flex-col text-[12px] text-gray-500"}>
                <div className={"flex items-center justify-between "}>
                  <span>Total Invoice Amount</span>
                  <span>
                    Rs. {commaSeparator(amountDetails?.invoiceAmount)}
                  </span>
                </div>{" "}
                <div className={"flex items-center justify-between"}>
                  <span>Total Paid Amount</span>
                  <span className={"text-red-500"}>
                    - Rs. {commaSeparator(amountDetails?.paidAmount)}
                  </span>
                </div>
              </div>
            </div>
            {amountDetails?.payableAmount ? <CheckoutModal /> : <></>}
          </div>
        )}
      </div>
    </div>
  );
}

const InvoiceDetailsCard = ({
  invoice,
}: {
  invoice: InvoiceAlongWithPaymentInterface;
}) => {
  const {
    optionObjects: { yearOptionsObject, feeCategoryOptionsObject },
  } = useContext(OptionContext);
  const { values, setFieldValue } = useFormikContext<PaymentInterface>();
  const isActive = values?.invoice_no == invoice?.id;
  const { invoiceAmount, payableAmount, paidAmount } = useMemo(() => {
    return getInvoicePaymentAmountDetails(invoice);
  }, [invoice]);
  const onSelectInvoice = async () => {
    await setFieldValue("invoice_no", invoice?.id);
    await setFieldValue("month", invoice?.month);
  };
  return (
    <div className={""}>
      <div
        onClick={onSelectInvoice}
        className={`flex items-start justify-between border-b-[1px] p-2 cursor-pointer ${
          isActive && " bg-blue-100"
        }`}
      >
        <div className={"flex flex-col "}>
          <span className={"text-[12px] font-displaySemiBold"}>
            {FiscalMonthConstant[invoice?.month]}{" "}
            {yearOptionsObject?.[invoice?.year_id]?.name}
          </span>
          <span className={"text-[10px]"}>
            Invoice number: {invoice?.invoice_no}
          </span>
        </div>
        <div className={"flex flex-col items-end"}>
          <span className={"text-[14px] font-displaySemiBold"}>
            Rs. {commaSeparator(payableAmount)}
          </span>
          <span className={"text-blue-500 text-[8px]"}>
            Paid amount Rs. ({commaSeparator(paidAmount)})
          </span>
          <div className={"flex flex-col text-[8px] text-right"}>
            <span>Invoice Amount</span>
            <span>Rs. {commaSeparator(invoiceAmount)}</span>
          </div>
        </div>
      </div>
      {isActive && (
        <div className={"flex flex-col p-2 bg-gray-50"}>
          <div>
            <span className={"text-black text-[12px]"}>Invoice Details</span>
            <StudentInvoiceTemplate
              invoice={invoice}
              returnOnlyInvoiceItem={true}
            />
          </div>
          {invoice?.payments?.length > 0 && (
            <div>
              <span className={" text-[12px]"}>Payment Details</span>
              <TableComponent
                containerStyle={"text-[10px]"}
                column={ReceivedPaymentTableColumn()}
                dataSource={invoice?.payments}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const CheckoutModal = () => {
  const {
    options: { bankOptions },
  } = useContext(OptionContext);
  const { values } = useFormikContext<PaymentInterface>();
  return (
    <div className={"flex flex-col gap-2 border-t-2 border-dotted pt-2"}>
      <div className={"grid grid-cols-2 gap-2"}>
        <MyTextField
          type={"number"}
          isRequired
          inputSize={"sm"}
          name={"amount"}
          placeholder={"eg: 1000"}
          label={"Amount Received (Rs.)"}
        />
        <MySelectField
          isRequired
          isClearable={true}
          inputSize={"sm"}
          name={"paid_by.payment_method"}
          label={"Payment Method"}
          option={{
            selectOptions: getPaymentMethodHandler(),
          }}
        />
      </div>
      <div className={"flex flex-col gap-1"}>
        <span className={"text-[12px] font-displaySemiBold"}>
          Depositor Details
        </span>
        <div className={"grid grid-cols-2 gap-2"}>
          <MyTextField
            inputSize={"sm"}
            isRequired
            name={"paid_by.name"}
            placeholder={"eg: John"}
            label={"Name"}
          />
          <MyTextField
            inputSize={"sm"}
            isRequired
            name={"paid_by.contact_number"}
            placeholder={"eg: 98********"}
            label={"Contact Number"}
          />
        </div>

        {values?.paid_by?.payment_method === PaymentMethodEnum.BANK && (
          <div className={"grid grid-cols-2 gap-2"}>
            <MySelectField
              option={{
                selectOptions: decodeBankOptionsHandler(bankOptions),
              }}
              inputSize={"sm"}
              isRequired
              name={"paid_by.bank_id"}
              label={"Bank"}
            />
            <MyTextField
              isRequired
              inputSize={"sm"}
              name={"paid_by.ref_number"}
              placeholder={"eg: Ref-102"}
              label={"Reference Number"}
            />
          </div>
        )}
        <MyTextField
          inputSize={"sm"}
          name={"paid_by.remarks"}
          placeholder={"eg: Received payment"}
          label={"Remarks"}
        />
      </div>
      <MyButton size={"sm"} name={"CONFIRM"} type={"submit"} />
    </div>
  );
};

const ReceivedPaymentTableColumn =
  (): TableColumnInterface<PaymentInterface>[] => {
    return [
      {
        title: "Date",
        render(renderData, key) {
          return (
            <span>{moment(renderData?.paid_at).format("YYYY-MM-DD")}</span>
          );
        },
      },
      {
        title: "Paid By",
        render(renderData, key) {
          return <div>{renderData?.paid_by?.name}</div>;
        },
      },
      {
        title: "Method",
        render(renderData, key) {
          return (
            <div>
              {capitalizeAfterSpace(renderData?.paid_by?.payment_method)}
              {renderData?.paid_by?.payment_method === PaymentMethodEnum.BANK &&
                ` (Ref: ${renderData?.paid_by?.ref_number})`}
            </div>
          );
        },
      },
      {
        title: "Amount",
        render(renderData, key) {
          return <div>Rs. {commaSeparator(renderData?.amount) || "-"}</div>;
        },
      },
    ];
  };
export default InvoicePaymentForm;
