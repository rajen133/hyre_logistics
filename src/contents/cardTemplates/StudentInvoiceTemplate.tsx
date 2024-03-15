import React, { useContext, useMemo } from "react";
import { InvoiceInterface } from "interfaces";
import { AppContext, OptionContext } from "context";
import { capitalizeAfterSpace, commaSeparator } from "utils";
import "./styles.css";
import NumberConverter from "number-to-words";
import moment from "moment";
interface PropsInterface {
  invoice: InvoiceInterface;
}
function StudentInvoiceTemplate({ invoice }: PropsInterface) {
  const {
    optionObjects: {
      gradeOptionsObject,
      streamOptionsObject,
      feeCategoryOptionsObject,
    },
  } = useContext(OptionContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const SchoolName = profileDetails?.tenant?.name;
  const SchoolAddress = profileDetails?.tenant?.address;
  const SchoolPan = "";
  const BillNo = invoice?.invoice_no;
  const StudentName = invoice?.invoice?.student?.name;
  const RollNo = invoice?.invoice?.student?.roll_no;
  const AccountNo = "";
  const Grade = gradeOptionsObject[invoice?.invoice?.student?.grade_id]?.name;
  const Faculty =
    streamOptionsObject[invoice?.invoice?.student?.stream_id]?.name;
  const InvoiceIssueDate = moment(invoice?.created_at).format("YYYY-MM-DD");
  const TransactionDate = "";

  const amountDetails = useMemo(() => {
    const sub_total_amount = (() => {
      let taxable = 0,
        non_taxable = 0;
      Object.values(invoice?.invoice?.fees)?.forEach((e) => {
        if (feeCategoryOptionsObject?.[e?.fee_category_id]?.is_taxable) {
          taxable += e?.amount;
        } else {
          non_taxable += e?.amount;
        }
      });

      return {
        taxable,
        non_taxable,
      };
    })();
    const discount_amount = (() => {
      let taxable = 0,
        non_taxable = 0;
      Object.values(invoice?.invoice?.discount)?.forEach((e) => {
        if (feeCategoryOptionsObject?.[e?.fee_category_id]?.is_taxable) {
          taxable += e?.amount;
        } else {
          non_taxable += e?.amount;
        }
      });

      return {
        taxable,
        non_taxable,
      };
    })();

    const discountedAmount = (() => {
      return {
        taxable: sub_total_amount?.taxable - discount_amount?.taxable || 0,
        non_taxable:
          sub_total_amount?.non_taxable - discount_amount?.non_taxable || 0,
      };
    })();
    const taxAmount = discountedAmount?.taxable * 0.01; // 1% tax
    const totalAmount = (() => {
      return (
        discountedAmount?.non_taxable + (discountedAmount?.taxable + taxAmount)
      );
    })();

    return {
      sub_total_amount: {
        taxable: sub_total_amount?.taxable,
        non_taxable: sub_total_amount?.non_taxable,
      },
      discount_amount: {
        taxable: discount_amount?.taxable,
        non_taxable: discount_amount?.non_taxable,
      },
      discounted_amount: {
        taxable: discountedAmount?.taxable,
        non_taxable: discountedAmount?.non_taxable,
      },
      tax_amount: taxAmount,
      total_amount: {
        taxable: discountedAmount?.taxable + taxAmount,
        non_taxable: discountedAmount?.non_taxable,
        amount: totalAmount,
      },
    };
  }, [invoice]);

  const formatAmountHandler = (amount: number) => {
    return amount ? `Rs. ${commaSeparator(amount)}` : "-";
  };
  const LeftSideDetails = {
    "Bill Number": BillNo,
    "School/College PAN": SchoolPan,
    "School/College Name": SchoolName,
    Address: SchoolAddress,
    "Name of Student": StudentName,
    "Roll No": RollNo,
    Grade: `${Grade} ${Faculty ? `[${Faculty}]` : ""}`,
    "Account No": AccountNo,
  };
  const RightSideDetails = {
    "Transaction Date": TransactionDate,
    "Invoice Issue Date": InvoiceIssueDate,
  };
  const fees = invoice?.invoice?.fees;
  return (
    <div className={"flex flex-col gap-2 text-[14px]"}>
      <div className={"text-center font-displaySemiBold"}>Invoice</div>
      <div className={"flex justify-between items-start"}>
        <div>
          {Object.keys(LeftSideDetails)?.map((e, key) => {
            return (
              <div className={"flex items-center gap-2"} key={key}>
                <span className={"font-displaySemiBold"}>{e}:</span>
                <span>{LeftSideDetails[e] || "-"}</span>
              </div>
            );
          })}
        </div>
        <div>
          {Object.keys(RightSideDetails)?.map((e, key) => {
            return (
              <div className={"flex items-center gap-2"} key={key}>
                <span className={"font-displaySemiBold"}>{e}: </span>
                <span>{RightSideDetails[e] || ""}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className={"text-right font-displaySemiBold"}>
        Method of payments: Cash/Cheque/Creditor/other
      </div>
      <div>
        <table className={" invoice_table_container text-[12px]"}>
          <thead className={""}>
            <tr>
              <th rowSpan={2}>S.No.</th>
              <th rowSpan={2}>Fee Descriptions</th>
              <th>Non Taxable Fee</th>
              <th>Taxable Fee</th>
            </tr>
            <tr>
              <th>Amount (Rs.)</th>
              <th>Amount (Rs.)</th>
            </tr>
          </thead>
          <tbody>
            {Object.keys(fees).map((fee, key) => {
              const details = fees[fee];
              const isTaxable =
                feeCategoryOptionsObject?.[details?.fee_category_id]
                  ?.is_taxable;
              return (
                <tr className={""} key={key}>
                  <td>{key + 1}.</td>
                  <td>{details?.title}</td>
                  <td>
                    {formatAmountHandler(!isTaxable ? details?.amount : 0)}
                  </td>
                  <td>
                    {formatAmountHandler(isTaxable ? details?.amount : 0)}
                  </td>
                </tr>
              );
            })}
            <tr className={""}>
              <td colSpan={2} className={"font-displaySemiBold"}>
                Sub-Total (Rs.)
              </td>
              <td className={"font-displaySemiBold"}>
                {formatAmountHandler(
                  amountDetails?.sub_total_amount?.non_taxable,
                )}
              </td>
              <td className={"font-displaySemiBold"}>
                {formatAmountHandler(amountDetails?.sub_total_amount?.taxable)}
              </td>
            </tr>
            <tr className={""}>
              <td colSpan={2}>Discount Amount</td>
              <td>
                {formatAmountHandler(
                  amountDetails?.discount_amount?.non_taxable,
                )}
              </td>
              <td>
                {formatAmountHandler(amountDetails?.discount_amount?.taxable)}
              </td>
            </tr>
            <tr className={"bg-gray-100"}>
              <td colSpan={2} className={"font-displaySemiBold"}>
                Discounted Amount
              </td>
              <td className={"font-displaySemiBold"}>
                {formatAmountHandler(
                  amountDetails?.discounted_amount?.non_taxable,
                )}
              </td>
              <td className={"font-displaySemiBold"}>
                {formatAmountHandler(amountDetails?.discounted_amount?.taxable)}
              </td>
            </tr>

            <tr className={""}>
              <td colSpan={2}>Eduction Service Fee 1%</td>
              <td>-</td>
              <td>{formatAmountHandler(amountDetails?.tax_amount)}</td>
            </tr>
            <tr className={"bg-gray-100"}>
              <td colSpan={2} className={"font-displaySemiBold"}>
                Total Amount
              </td>
              <td className={"font-displaySemiBold"}>
                {formatAmountHandler(amountDetails?.total_amount?.non_taxable)}
              </td>{" "}
              <td className={"font-displaySemiBold"}>
                {formatAmountHandler(amountDetails?.total_amount?.taxable)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div>
        <div
          className={"flex items-center gap-2 font-displaySemiBold text-[14px]"}
        >
          <span>Total Amount: </span>
          <span>
            {formatAmountHandler(amountDetails?.total_amount?.amount)}
          </span>
        </div>
        <div className={"flex items-center  font-displaySemiBold text-[14px]"}>
          <span>In words: </span>
          <span>
            {capitalizeAfterSpace(
              NumberConverter?.toWords(amountDetails?.total_amount?.amount),
            )}
            only.
          </span>
        </div>
      </div>
      <div
        className={"flex flex-col font-displaySemiBold text-center items-end"}
      >
        <div className={"flex flex-col"}>
          <span>......................................</span>
          <span>Authorized by</span>
        </div>
      </div>
    </div>
  );
}

export default StudentInvoiceTemplate;
