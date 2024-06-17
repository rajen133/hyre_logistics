import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  StaffLoanInterface,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook, useDateHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { PageLinks } from "routes";

import { LoanContext } from "../context";
import { commaSeparator } from "utils";
import { usePageQueryHook } from "hooks";
import { OptionContext } from "context";

function LoanTableColumn(
  query?: any,
): TableColumnInterface<StaffLoanInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(LoanContext);
  const { navigateWithReturnURL } = usePageQueryHook();
  const { checkHaveAccess } = useAuthorizationHook();
  const {
    optionObjects: { bankOptionsObject },
  } = useContext(OptionContext);
  // TODO: update permission
  const canDelete = checkHaveAccess(BusinessPermissionEnum.INVOICE_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.INVOICE_DELETE);
  const { systemFormatDate } = useDateHook();
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Bank",
      render(renderData, key) {
        return <span>{bankOptionsObject?.[renderData?.bank_id]?.name}</span>;
      },
    },
    {
      title: "Loan Amount",
      render(renderData, key) {
        return <span>{commaSeparator(renderData?.loan_amount)}</span>;
      },
    },
    {
      title: "EMI Amount",
      render(renderData, key) {
        return <span>{renderData?.emi_amount}</span>;
      },
    },
    {
      title: "Purpose",
      render(renderData, key) {
        return <span>{renderData?.purpose_of_loan || "-"}</span>;
      },
    },
    {
      title: "Payback Time (Month)",
      render(renderData, key) {
        return <span>{renderData?.payback_time}</span>;
      },
    },
    {
      title: "Issued On",
      render(renderData, key) {
        return <span>{systemFormatDate(renderData?.issued_on)}</span>;
      },
    },
    {
      title: "Expired On",
      render(renderData, key) {
        return <span>{systemFormatDate(renderData?.expired_on)}</span>;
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
                  navigateWithReturnURL(
                    PageLinks.staff_loan.edit(renderData?.id),
                  );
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

export default LoanTableColumn;
