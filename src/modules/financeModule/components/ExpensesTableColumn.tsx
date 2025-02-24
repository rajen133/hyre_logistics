import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  ExpensesInterface,
  TableColumnInterface,
} from "interfaces";
import { OptionContext } from "context";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";
import { capitalizeAfterSpace, DecodeFiscalMonthValue } from "utils";

import { ExpensesContext } from "../context";

function ExpensesTableColumn(
  query: any,
): TableColumnInterface<ExpensesInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(ExpensesContext);
  const {
    optionObjects: { fiscalYearOptionsObject },
  } = useContext(OptionContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const navigate = useNavigate();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.BASIC_SALARY_DELETE); // TODO: update permission
  const canEdit = checkHaveAccess(BusinessPermissionEnum.BASIC_SALARY_UPDATE); // TODO: update permission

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
      title: "Month",
      render(renderData) {
        return (
          <span>
            {capitalizeAfterSpace(DecodeFiscalMonthValue[renderData?.month])}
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
                  navigate(PageLinks.expenses.edit(renderData?.id));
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

export default ExpensesTableColumn;
