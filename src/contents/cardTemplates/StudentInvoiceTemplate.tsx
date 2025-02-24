import React, { useContext, useMemo } from "react";
import { InvoiceInterface } from "interfaces";
import { AppContext, OptionContext } from "context";
import {
  commaSeparator,
  convertNumberToWordHandler,
  getInvoiceAmountSummary,
} from "utils";
import "./styles.css";
import moment from "moment";
interface PropsInterface {
  invoice: InvoiceInterface;
  returnOnlyInvoiceItem?: boolean;
}
function StudentInvoiceTemplate({
  invoice,
  returnOnlyInvoiceItem,
}: PropsInterface) {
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
  const InvoiceNo = invoice?.invoice_no;
  const StudentName = invoice?.invoice?.student?.name;
  const RollNo = invoice?.invoice?.student?.roll_no;
  const AccountNo = "";
  const Grade = gradeOptionsObject[invoice?.invoice?.student?.grade_id]?.name;
  const InvoiceIssueDate = moment(invoice?.generated_at).format("YYYY-MM-DD");
  const InvoiceDueDate = invoice?.invoice?.due_date
    ? moment(invoice?.invoice?.due_date).format("YYYY-MM-DD")
    : "";

  const amountDetails = useMemo(() => {
    return getInvoiceAmountSummary(invoice);
  }, [invoice]);
  const formatAmountHandler = (amount: number) => {
    return amount ? `Rs. ${commaSeparator(amount)}` : 0;
  };
  const LeftSideDetails = {
    "Student Name": StudentName,
    ...(RollNo && { "Roll No.": RollNo || "" }),
    Grade: `${Grade}`,
  };
  const RightSideDetails = {
    "Invoice No.": `#${InvoiceNo}`,
    Date: InvoiceIssueDate,
    ...(InvoiceDueDate && { "Due Date": InvoiceDueDate || "" }),
  };
  const fees = invoice?.invoice?.fees;
  const InvoiceItemSummary = (
    <table className={" invoice_table_container text-[14px]"}>
      <thead>
        <tr>
          <th rowSpan={2}>S.No.</th>
          <th rowSpan={2}>Fee Descriptions</th>
          <th>Non Taxable Fee</th>
          <th>Taxable Fee</th>
        </tr>
        <tr>
          <th>Amount</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        {fees &&
          Object?.keys(fees)?.map((fee, key) => {
            const details = fees?.[fee];
            const isTaxable =
              feeCategoryOptionsObject?.[details?.fee_category_id]?.is_taxable;
            return (
              <tr className={""} key={key}>
                <td>{key + 1}.</td>
                <td>
                  {details?.title} {/*{details?.product_detail?.qty &&*/}
                  {/*  `x ${details?.product_detail?.qty}`}*/}
                  {/*  TODO: fix here*/}
                </td>
                <td>
                  {formatAmountHandler(!isTaxable ? details?.amount : 0) || ""}
                </td>
                <td>
                  {formatAmountHandler(isTaxable ? details?.amount : 0) || ""}
                </td>
              </tr>
            );
          })}
        <tr className={""}>
          <td colSpan={2}>Sub-Total</td>
          <td>
            {formatAmountHandler(
              amountDetails?.sub_total_amount?.non_taxable,
            ) || ""}
          </td>
          <td>
            {formatAmountHandler(amountDetails?.sub_total_amount?.taxable) ||
              ""}
          </td>
        </tr>
        <tr className={""}>
          <td colSpan={2}>Discount Amount</td>
          <td>
            {formatAmountHandler(amountDetails?.discount_amount?.non_taxable) ||
              ""}
          </td>
          <td>
            {formatAmountHandler(amountDetails?.discount_amount?.taxable) || ""}
          </td>
        </tr>
        <tr className={"bg-gray-100"}>
          <td colSpan={2}>Discounted Amount</td>
          <td className={"font-displaySemiBold"}>
            {formatAmountHandler(
              amountDetails?.discounted_amount?.non_taxable,
            ) || ""}
          </td>
          <td>
            {formatAmountHandler(amountDetails?.discounted_amount?.taxable) ||
              ""}
          </td>
        </tr>

        <tr className={""}>
          <td colSpan={2}>Eduction Service Fee</td>
          <td></td>
          <td>{formatAmountHandler(amountDetails?.tax_amount) || ""}</td>
        </tr>
        <tr className={"bg-gray-100"}>
          <td colSpan={2}>Total Amount</td>
          <td>
            {formatAmountHandler(amountDetails?.total_amount?.non_taxable) ||
              ""}
          </td>{" "}
          <td>
            {formatAmountHandler(amountDetails?.total_amount?.taxable) || ""}
          </td>
        </tr>
      </tbody>
    </table>
  );
  if (returnOnlyInvoiceItem) {
    return InvoiceItemSummary;
  }
  return (
    <div className={"flex flex-col gap-10 text-[14px]"}>
      <div className={"flex justify-between items-start "}>
        <div>
          <div className={"font-displaySemiBold"}>Issued To:</div>
          {Object.keys(LeftSideDetails)?.map((e, key) => {
            return (
              <div
                className={`grid grid-cols-[125px_auto] items-center gap-2`}
                key={key}
              >
                <span className={"flex justify-start"}>{e}: </span>
                <span>{LeftSideDetails[e] || ""}</span>
              </div>
            );
          })}
        </div>
        <div>
          {Object.keys(RightSideDetails)?.map((e, key) => {
            return (
              <div
                className={`grid grid-cols-2  items-center gap-5 ${
                  !key && "font-displaySemiBold"
                }`}
                key={key}
              >
                <span className={"flex justify-end"}>{e}: </span>
                <span>{RightSideDetails[e] || ""}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div>{InvoiceItemSummary}</div>
      <div>
        <div className={"flex items-center gap-2 text-[14px]"}>
          <span>Total Payable Amount: </span>
          <span>
            {formatAmountHandler(invoice?.invoice?.total_payable_amount) || 0}
          </span>
        </div>
        <div className={"flex items-center gap-2  text-[14px]"}>
          <span>In words:</span>
          <span>
            {" "}
            {convertNumberToWordHandler(invoice?.invoice?.total_payable_amount)}
          </span>
        </div>
      </div>
      {/*<div*/}
      {/*  className={"flex flex-col font-displaySemiBold text-center items-end"}*/}
      {/*>*/}
      {/*  <div className={"flex flex-col"}>*/}
      {/*    <span>......................................</span>*/}
      {/*    <span>Authorized by</span>*/}
      {/*  </div>*/}
      {/*</div>*/}
    </div>
  );
}

export default StudentInvoiceTemplate;
