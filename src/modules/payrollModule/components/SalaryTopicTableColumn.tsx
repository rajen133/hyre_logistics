import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  SalaryTopicInterface,
  TableColumnInterface,
} from "interfaces";
import { OptionContext } from "context";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";
import { capitalizeAfterSpace } from "utils";

import { SalaryTopicContext } from "../context";

function SalaryTopicTableColumn(
  query: any,
): TableColumnInterface<SalaryTopicInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(SalaryTopicContext);
  const {
    optionObjects: { informationOptionsObject },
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
      title: "Topic",
      render(renderData) {
        return <span>{renderData?.topic}</span>;
      },
    },
    {
      title: "Salary Category",
      render(renderData) {
        return (
          <span>
            {informationOptionsObject[renderData?.salary_category_id]
              ?.sub_category || "-"}
          </span>
        );
      },
    },
    {
      title: "Pay Type",
      render(renderData) {
        return <span>{capitalizeAfterSpace(renderData?.pay_type)}</span>;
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
                  navigate(PageLinks.salaryTopics.edit(renderData?.id));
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

export default SalaryTopicTableColumn;
