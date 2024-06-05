import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  TableColumnInterface,
  TaxRuleInterface,
} from "interfaces";
import { OptionContext } from "context";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";
import { GenderOptionObj, MaritalOptionObj } from "utils";

import { TaxRuleContext } from "../context";

function TaxRuleTableColumn(
  query: any,
): TableColumnInterface<TaxRuleInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(TaxRuleContext);
  const {
    optionObjects: { salaryTopicOptionsObject, yearOptionsObject },
  } = useContext(OptionContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const navigate = useNavigate();
  // TODO: update permission
  const canDelete = checkHaveAccess(BusinessPermissionEnum.INVOICE_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.INVOICE_DELETE);

  // tax_percentage: number;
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
        return <span>{yearOptionsObject[renderData?.year_id]?.name}</span>;
      },
    },
    {
      title: "Tax Slab",
      render(renderData) {
        return <span>{renderData?.tax_slab || 0}</span>;
      },
    },
    {
      title: "Base Amount",
      render(renderData) {
        return <span>{renderData?.base_amount || 0}</span>;
      },
    },
    {
      title: "Min Amount",
      render(renderData) {
        return <span>{renderData?.min_amount || 0}</span>;
      },
    },
    {
      title: "Max Amount",
      render(renderData) {
        return <span>{renderData?.max_amount || 0}</span>;
      },
    },
    {
      title: "Gender",
      render(renderData) {
        return <span>{GenderOptionObj[renderData?.gender] || "-"}</span>;
      },
    },
    {
      title: "Marital Status",
      render(renderData) {
        return <span>{MaritalOptionObj[renderData?.marital_status]}</span>;
      },
    },
    {
      title: "Tax (%)",
      render(renderData) {
        return <span>{renderData?.tax_percentage}%</span>;
      },
    },

    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              canEdit && {
                name: "Edit",
                handler() {
                  navigate(PageLinks.taxRule.edit(renderData?.id));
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

export default TaxRuleTableColumn;
