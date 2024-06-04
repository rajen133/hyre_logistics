import React, { useContext } from "react";

import {
  BasicSalaryInterface,
  BusinessPermissionEnum,
  TableColumnInterface,
} from "interfaces";
import { OptionContext } from "context";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";
import { commaSeparator } from "utils";

import { BasicSalaryContext } from "../context";

function BasicSalaryTableColumn(
  query: any,
): TableColumnInterface<BasicSalaryInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(BasicSalaryContext);
  const {
    optionObjects: { salaryTopicOptionsObject, yearOptionsObject },
  } = useContext(OptionContext);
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
      title: "Year",
      render(renderData) {
        return <span>{yearOptionsObject[renderData?.year_id]?.name}</span>;
      },
    },
    {
      title: "Topic",
      render(renderData) {
        return (
          <span>
            {salaryTopicOptionsObject[renderData?.salary_topic_id]?.topic ||
              "-"}
          </span>
        );
      },
    },
    {
      title: "Basic Salary",
      render(renderData) {
        return <span>{commaSeparator(renderData?.basic_salary)}</span>;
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
                  navigate(PageLinks.basicSalary.edit(renderData?.id));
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

export default BasicSalaryTableColumn;
