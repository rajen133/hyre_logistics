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
import { ProductNameComponent } from "./index";

function ProductTableColumn(
  query?: any,
): TableColumnInterface<InventoryProductInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(ProductContext);

  const { checkHaveAccess } = useAuthorizationHook();
  const navigate = useNavigate();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.PRODUCT_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.PRODUCT_UPDATE);

  return [
    {
      title: "S.N.",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Name",
      render(renderData) {
        return <ProductNameComponent id={renderData?.id} />;
      },
    },
    {
      title: "Description",
      render(renderData) {
        return <p>{renderData?.description}</p>;
      },
    },
    {
      title: "Price/unit",
      render(renderData) {
        return (
          <span>
            Rs. {commaSeparator(renderData?.price)} / {renderData?.unit}
          </span>
        );
      },
    },
    {
      title: "Stocked Qty.",
      render(renderData) {
        return <span>{renderData?.stocked_qty}</span>;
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
