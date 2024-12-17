import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  StaffSalaryInterface,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { PageLinks } from "routes";

import { OptionContext } from "context";
import {
  capitalizeAfterSpace,
  commaSeparator,
  DecodeFiscalMonthValue,
} from "utils";

import { SalaryContext } from "../context";
import usePageQueryHooks from "../../../hooks/usePageQueryHook";

function SalaryTableColumn(
  query: any,
): TableColumnInterface<StaffSalaryInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(SalaryContext);
  const {
    optionObjects: { salaryTopicOptionsObject, fiscalYearOptionsObject },
  } = useContext(OptionContext);
  const { navigateWithReturnURL } = usePageQueryHooks();

  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.STAFF_SALARY_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.STAFF_SALARY_CREATE);

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Fiscal Year",
      render(renderData, key) {
        return (
          <span>
            {fiscalYearOptionsObject?.[renderData?.year_id]?.name || "-"}
          </span>
        );
      },
    },
    {
      title: "Month",
      render(renderData, key) {
        return (
          <span>
            {capitalizeAfterSpace(
              DecodeFiscalMonthValue?.[renderData?.month],
            ) || "-"}
          </span>
        );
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
