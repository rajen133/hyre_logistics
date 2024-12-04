import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  ProductRequestInterface,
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
): TableColumnInterface<ProductRequestInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
    approveProductRequestHandler,
  } = useContext(ProductRequestContext);
  const {
    optionObjects: { usersOptionsObject, inventoryProductOptionsObject },
  } = useContext(OptionContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const navigate = useNavigate();
  const canDelete = checkHaveAccess(
    BusinessPermissionEnum.PRODUCT_REQUEST_DELETE,
  );
  const canEdit = checkHaveAccess(
    BusinessPermissionEnum.PRODUCT_REQUEST_UPDATE,
  );
  const canApprove = checkHaveAccess(
    BusinessPermissionEnum.PRODUCT_REQUEST_APPROVE,
  );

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
      title: "Billable",
      render(renderData) {
        return (
          <span>{renderData?.is_billable ? "Billable" : "Non-billable"}</span>
        );
      },
    },
    {
      title: "Instant Billing",
      render(renderData) {
        return <span>{renderData?.instant_billing ? "Yes" : "No"}</span>;
      },
    },
    {
      title: "Total Amount",
      render(renderData) {
        return <span>{renderData?.total_amount}</span>;
      },
    },
    {
      title: "Status",
      render(renderData) {
        return (
          <StatusButton
            isDisabled={
              !(
                canApprove &&
                renderData?.status == PurchaseOrderStatusEnum.PENDING
              )
            }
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
