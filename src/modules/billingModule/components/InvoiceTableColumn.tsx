import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  InvoiceInterface,
  TableColumnInterface,
} from "interfaces";
import { OptionContext } from "context";
import { useAuthorizationHook, useOptionHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { InvoiceContext } from "../context";
import {
  capitalizeAfterSpace,
  commaSeparator,
  DecodeFiscalMonthValue,
  getInvoiceAmountSummary,
} from "utils";
import moment from "moment";

function InvoiceTableColumn(
  query: any,
  onViewClick: any,
): TableColumnInterface<InvoiceInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(InvoiceContext);
  const {
    optionObjects: {
      gradeOptionsObject,
      streamOptionsObject,
      fiscalYearOptionsObject,
    },
  } = useContext(OptionContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.INVOICE_DELETE);
  const { getFormattedGradeLabelHandler } = useOptionHook();
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Invoice No.",
      render(renderData) {
        return <span>#{renderData?.invoice_no}</span>;
      },
    },
    {
      title: "Year",
      render(renderData) {
        return (
          <span>{fiscalYearOptionsObject?.[renderData?.year_id]?.name}</span>
        );
      },
    },
    {
      title: "Month",
      render(renderData) {
        return (
          <span>
            {capitalizeAfterSpace(DecodeFiscalMonthValue?.[renderData?.month])}
          </span>
        );
      },
    },
    {
      title: "Student Name",
      render(renderData) {
        return <span>{renderData?.invoice?.student?.name}</span>;
      },
    },
    {
      title: "Grade",
      render(renderData) {
        const gradeDetails = renderData?.invoice?.student;
        const name = `${gradeOptionsObject[gradeDetails?.grade_id]?.name}`;
        if (gradeDetails?.stream_id) {
          name.concat(` ${streamOptionsObject[gradeDetails?.stream_id]?.name}`);
        }
        return (
          <span>
            {getFormattedGradeLabelHandler({
              grade_id: gradeDetails?.grade_id,
              showLabel: true,
            })}
          </span>
        );
      },
    },
    {
      title: "Generated Date",
      render(renderData) {
        if (!renderData?.generated_at) {
          return <span>-</span>;
        }
        return (
          <span className={"text-[14px]"}>
            {moment(renderData?.generated_at).format("YYYY-MM-DD hh:mm A") ||
              "-"}
          </span>
        );
      },
    },
    {
      title: "Printed Date",
      render(renderData) {
        if (!renderData?.printed_at) {
          return <span>-</span>;
        }
        return (
          <span className={"text-[14px]"}>
            {moment(renderData?.printed_at).format("YYYY-MM-DD hh:mm A") || "-"}
          </span>
        );
      },
    },

    {
      title: "Invoice Amount",
      render(renderData) {
        const { total_amount } = getInvoiceAmountSummary(renderData);
        return <span>Rs. {commaSeparator(total_amount?.total) || "0"}</span>;
      },
    },
    {
      title: "Due Amount",
      render(renderData) {
        return (
          <span>
            Rs.{" "}
            {commaSeparator(renderData?.invoice?.total_payable_amount) || "0"}
          </span>
        );
      },
    },
    {
      title: "Paid Amount",
      render(renderData) {
        return (
          <span>
            Rs. {commaSeparator(renderData?.invoice?.total_paid_amount) || "0"}
          </span>
        );
      },
    },
    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "View",
                handler() {
                  typeof onViewClick === "function" && onViewClick(renderData);
                },
              },
              canDelete && {
                name: "Delete",
                handler() {
                  deleteHandler(renderData?.id, {
                    onSuccess(): any {
                      getListsHandler(query);
                    },
                  });
                },
              },
            ]}
          />
        );
      },
    },
  ];
}

export default InvoiceTableColumn;
