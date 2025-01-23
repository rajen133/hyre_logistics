import React, { useContext } from "react";

import {
  DiscountAmountTypeEnum,
  BusinessPermissionEnum,
  RulePolicyInterface,
  TableColumnInterface,
} from "interfaces";
import { OptionContext } from "context";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";
import { capitalizeAfterSpace } from "utils";

import { RulePolicyContext } from "../context";

function RulePolicyTableColumn(
  query?: any,
): TableColumnInterface<RulePolicyInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(RulePolicyContext);
  const {
    optionObjects: { fiscalYearOptionsObject },
  } = useContext(OptionContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const navigate = useNavigate();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.RULE_POLICY_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.RULE_POLICY_UPDATE);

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
        return (
          <span>{fiscalYearOptionsObject[renderData?.year_id]?.name}</span>
        );
      },
    },
    {
      title: "Name",
      render(renderData) {
        return <span>{renderData?.policy}</span>;
      },
    },
    {
      title: "Policy Type",
      render(renderData) {
        return <span>{capitalizeAfterSpace(renderData?.policy_type)}</span>;
      },
    },
    {
      title: "Value",
      render(renderData) {
        const isPercentage =
          renderData?.value_type === DiscountAmountTypeEnum.PERCENTAGE;
        return (
          <span>
            {renderData?.value}
            {isPercentage ? "%" : ""}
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
              canEdit && {
                name: "Edit",
                handler() {
                  navigate(PageLinks.rulePolicy.edit(renderData?.id));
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

export default RulePolicyTableColumn;
