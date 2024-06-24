import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  InventoryProductInterface,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

import { ProductContext } from "../context";
import { commaSeparator } from "utils";

function ProductTableColumn(
  query?: any,
): TableColumnInterface<InventoryProductInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(ProductContext);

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
      title: "Name",
      render(renderData) {
        return <span>{renderData?.name}</span>;
      },
    },
    {
      title: "SKU",
      render(renderData) {
        return <span>{renderData?.sku}</span>;
      },
    },
    {
      title: "Stocked Qty.",
      render(renderData) {
        return <span>{renderData?.stocked_qty}</span>;
      },
    },
    {
      title: "Price (Rs.)",
      render(renderData) {
        return <span>{commaSeparator(renderData?.price)}</span>;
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
                  navigate(PageLinks.inventoryProduct.edit(renderData?.id));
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

export default ProductTableColumn;
