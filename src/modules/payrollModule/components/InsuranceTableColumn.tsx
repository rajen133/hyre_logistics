import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  StaffInsuranceInterface,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook, useDateHook, usePageQueryHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { PageLinks } from "routes";

import { InsuranceContext } from "../context";
import { commaSeparator } from "utils";

function InsuranceTableColumn(
  query?: any,
): TableColumnInterface<StaffInsuranceInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(InsuranceContext);

  const { checkHaveAccess } = useAuthorizationHook();
  const { navigateWithReturnURL } = usePageQueryHook();
  const { systemFormatDate } = useDateHook();
  // TODO: update permission
  const canDelete = checkHaveAccess(BusinessPermissionEnum.INVOICE_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.INVOICE_DELETE);

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Company",
      render(renderData, key) {
        return <span>{renderData?.insurance_company_name}</span>;
      },
    },
    {
      title: "Policy No.",
      render(renderData, key) {
        return <span>{renderData?.policy_no}</span>;
      },
    },
    {
      title: "Premium Amount",
      render(renderData, key) {
        return <span>{commaSeparator(renderData?.premium_amount)}</span>;
      },
    },
    {
      title: "Start Date",
      render(renderData, key) {
        return <span>{systemFormatDate(renderData?.start_date)}</span>;
      },
    },
    {
      title: "Till Date",
      render(renderData, key) {
        return <span>{systemFormatDate(renderData?.till_date)}</span>;
      },
    },
    {
      title: "Expired On",
      render(renderData, key) {
        return <span>{systemFormatDate(renderData?.expired_on) || "-"}</span>;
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
                    PageLinks.staff_insurance.edit(renderData?.id),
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

export default InsuranceTableColumn;
