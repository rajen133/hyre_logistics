import React from "react";

import { TableColumnInterface, TaxRuleInterface } from "interfaces";

import { capitalizeAfterSpace, commaSeparator } from "utils";

function TaxRuleTableColumn(): TableColumnInterface<TaxRuleInterface>[] {
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Year",
      render(renderData) {
        return <span>{renderData?.year}</span>;
      },
    },
    {
      title: "Marital Status",
      render(renderData) {
        return <span>{capitalizeAfterSpace(renderData?.marital_status)}</span>;
      },
    },

    {
      title: "Base Amount",
      render(renderData) {
        return <span>Rs. {commaSeparator(renderData?.base_amount) || 0}</span>;
      },
    },
    {
      title: "Min Amount",
      render(renderData) {
        return <span>Rs. {commaSeparator(renderData?.min_amount) || 0}</span>;
      },
    },
    {
      title: "Max Amount",
      render(renderData) {
        return <span>Rs. {commaSeparator(renderData?.max_amount) || 0}</span>;
      },
    },
    {
      title: "Tax (%)",
      render(renderData) {
        return <span>{renderData?.tax_percentage}%</span>;
      },
    },
    {
      title: "Tax Slab",
      render(renderData) {
        return <span>{renderData?.tax_slab || 0}</span>;
      },
    },
  ];
}

export default TaxRuleTableColumn;
