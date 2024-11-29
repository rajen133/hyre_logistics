import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  InventoryPurchaseRequestInterface,
  PurchaseOrderStatusEnum,
  StatusColorEnum,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton, StatusButton } from "components";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

import { ProductRequestContext } from "../context";
import { OptionContext } from "context";

function ProductRequestTableColumn(
  query?: any,
): TableColumnInterface<InventoryPurchaseRequestInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
    approveProductRequestHandler,
  } = useContext(ProductRequestContext);
  const {
    optionObjects: { usersOptionsObject, inventoryProductOptionsObject },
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
      title: "User",
      render(renderData) {
        return (
          <span>{usersOptionsObject[renderData?.user_id]?.name || "-"}</span>
        );
      },
    },
    {
      title: "Product",
      render(renderData) {
        return (
          <span>
            {inventoryProductOptionsObject[renderData?.product_id]?.name || "-"}
          </span>
        );
      },
    },
    {
      title: "Qty.",
      render(renderData) {
        return <span>{renderData?.qty}</span>;
      },
    },
    {
      title: "Status",
      render(renderData) {
        return (
          <StatusButton
            isDisabled={renderData?.status == PurchaseOrderStatusEnum.APPROVED}
            status={[
              {
                color: StatusColorEnum.YELLOW,
                label: "Pending",
                value: PurchaseOrderStatusEnum.PENDING,
              },
              {
                color: StatusColorEnum.GREEN,
                label: "Approved",
                value: PurchaseOrderStatusEnum.APPROVED,
              },
            ]}
            active={renderData?.status}
            onChangeHandler={() => {
              if (renderData?.status == PurchaseOrderStatusEnum.PENDING) {
                approveProductRequestHandler(renderData?.id, {
                  onSuccess(payload?: any): any {
                    getListsHandler(query);
                  },
                });
              }
            }}
          />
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
                  navigate(
                    PageLinks.inventoryProductRequest.edit(renderData?.id),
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

export default ProductRequestTableColumn;
