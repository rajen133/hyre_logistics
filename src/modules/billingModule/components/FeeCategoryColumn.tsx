import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  BusinessPermissionEnum,
  FeeCategoryInterface,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";

import { FeeCategoryContext } from "../context";
import { useAuthorizationHook } from "hooks";

function FeeCategoryColumn(
  query: any,
): TableColumnInterface<FeeCategoryInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(FeeCategoryContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canEdit = checkHaveAccess(BusinessPermissionEnum.FEE_CATEGORY_UPDATE);
  const canDelete = checkHaveAccess(BusinessPermissionEnum.FEE_CATEGORY_DELETE);

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Title",
      render(renderData) {
        return <span>{renderData?.title}</span>;
      },
    },
    {
      title: "Type",
      render(renderData) {
        return (
          <span>
            {renderData?.is_recurring ? "Recurring" : "Non-recurring"}
          </span>
        );
      },
    },
    {
      title: "Tax",
      render(renderData) {
        return (
          <span>{renderData?.is_taxable ? "Taxable" : "Non-taxable"}</span>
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
                  navigate(PageLinks.feeCategory.edit(renderData?.id));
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

export default FeeCategoryColumn;
