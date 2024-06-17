import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  StaffSalaryInterface,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

import { OptionContext } from "context";
import { commaSeparator } from "utils";

import { SalaryContext } from "../context";
import usePageQueryHooks from "../../../hooks/usePageQueryHook";

function SalaryTableColumn(
  query: any,
): TableColumnInterface<StaffSalaryInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(SalaryContext);
  const {
    optionObjects: { salaryTopicOptionsObject },
  } = useContext(OptionContext);
  const { navigateWithReturnURL } = usePageQueryHooks();

  const { checkHaveAccess } = useAuthorizationHook();
  const navigate = useNavigate();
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
      title: "Topic",
      render(renderData, key) {
        return (
          <span>
            {salaryTopicOptionsObject?.[renderData?.salary_topic_id]?.topic ||
              "-"}
          </span>
        );
      },
    },
    {
      title: "Amount",
      render(renderData, key) {
        return <span>{commaSeparator(renderData?.amount)}</span>;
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
                    PageLinks.staff_salary.edit(renderData?.id),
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

export default SalaryTableColumn;
