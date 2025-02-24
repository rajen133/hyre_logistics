import React from "react";

import { InventoryReportInterface, TableColumnInterface } from "interfaces";
import { ProductNameComponent } from "./index";

function InventoryReportTableColumn(
  query?: any,
): TableColumnInterface<InventoryReportInterface>[] {
  return [
    {
      title: "S.N.",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Product",
      render(renderData) {
        return <ProductNameComponent id={renderData?.product?.id} />;
      },
    },
    {
      title: "Opening Stock",
      render(renderData) {
        return <span>{renderData?.opening || 0} </span>;
      },
    },
    {
      title: "Stock In",
      render(renderData) {
        return <span>{renderData?.in || 0} </span>;
      },
    },
    {
      title: "Stock Out",
      render(renderData) {
        return <span>{renderData?.out || 0} </span>;
      },
    },
    {
      title: "Closing Stock",
      render(renderData) {
        return <span>{renderData?.balance || 0}</span>;
      },
    },
  ];
}

export default InventoryReportTableColumn;
