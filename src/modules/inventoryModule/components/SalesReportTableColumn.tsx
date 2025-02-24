import React, { useContext } from "react";

import {
  InventorySalesReportInterface,
  TableColumnInterface,
} from "interfaces";
import { UserTableProfile } from "components";

import { OptionContext } from "context";
import moment from "moment/moment";
import { ProductNameComponent } from "./index";
import { commaSeparator } from "utils";

function SalesReportTableColumn(): TableColumnInterface<InventorySalesReportInterface>[] {
  const {
    optionObjects: { usersOptionsObject },
  } = useContext(OptionContext);

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Requested By",
      render(renderData) {
        return (
          <UserTableProfile
            user_id={renderData?.user_id}
            details={{
              firstName: usersOptionsObject[renderData?.user_id]?.name,
              role: usersOptionsObject[renderData?.user_id]?.type,
            }}
          />
        );
      },
    },
    {
      title: "Product",
      render(renderData) {
        return <ProductNameComponent id={renderData?.product_id} />;
      },
    },
    {
      title: "Billable",
      render(renderData) {
        return (
          <span>{renderData?.is_billable ? "Billable" : "Non-billable"}</span>
        );
      },
    },

    {
      title: "Approved By",
      render(renderData) {
        return (
          <UserTableProfile
            details={{
              firstName: usersOptionsObject?.[renderData?.approved_by]?.name,
              role: usersOptionsObject?.[renderData?.approved_by]?.type,
            }}
          />
        );
      },
    },
    {
      title: "Approved at",
      render(renderData) {
        return (
          <span>{moment(renderData?.approved_at).format("YYYY-MM-DD")}</span>
        );
      },
    },
    {
      title: "Quantity",
      render(renderData) {
        return <span>{renderData?.quantity}</span>;
      },
    },
    {
      title: "Price/unit",
      render(renderData) {
        return <span>Rs. {commaSeparator(renderData?.price_per_unit)}</span>;
      },
    },
    {
      title: "Amount",
      render(renderData) {
        return <span>Rs. {commaSeparator(renderData?.price)}</span>;
      },
    },
  ];
}

export default SalesReportTableColumn;
