import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  PurchaseOrderInterface,
  PurchaseOrderStatusEnum,
  StatusColorEnum,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook } from "hooks";
import { MyButton, MyMoreOptionButton, StatusButton } from "components";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

import { PurchaseOrderContext } from "../context";
import { OptionContext } from "context";
import { commaSeparator } from "utils";

function PurchaseOrderTableColumn(
  query?: any,
): TableColumnInterface<PurchaseOrderInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
    approvePurchaseOrderHandler,
  } = useContext(PurchaseOrderContext);
  const {
    optionObjects: {
      inventoryVendorOptionsObject,
      inventoryProductOptionsObject,
    },
  } = useContext(OptionContext);

  const { checkHaveAccess } = useAuthorizationHook();
  const navigate = useNavigate();
  const canDelete = checkHaveAccess(
    BusinessPermissionEnum.PURCHASE_ORDER_DELETE,
  );
  const canEdit = checkHaveAccess(BusinessPermissionEnum.PURCHASE_ORDER_UPDATE);
  const canApprove = checkHaveAccess(
    BusinessPermissionEnum.PURCHASE_ORDER_APPROVE,
  );

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Product Name",
      render(renderData) {
        return (
          <span>
            {inventoryProductOptionsObject?.[renderData?.product_id]?.name ||
              "-"}
          </span>
        );
      },
    },
    {
      title: "Purchase From",
      render(renderData) {
        return (
          <span>
            {inventoryVendorOptionsObject?.[renderData?.vendor_id]?.name || "-"}
          </span>
        );
      },
    },
    {
      title: "Price/unit (Rs.)",
      render(renderData) {
        return <span>{commaSeparator(renderData?.price_per_unit)}</span>;
      },
    },
    {
      title: "Quantity",
      render(renderData) {
        return <span>{renderData?.qty}</span>;
      },
    },

    {
      title: "Status",
      render(renderData) {
        return (
          <StatusButton
            isDisabled={
              !(
                canApprove ||
                renderData?.status == PurchaseOrderStatusEnum.APPROVED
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
                approvePurchaseOrderHandler(renderData?.id, {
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
      title: "Letter",
      render(renderData) {
        return (
          renderData?.status == PurchaseOrderStatusEnum.APPROVED && (
            <div>
              <MyButton
                isOutline
                name={"View"}
                size={"sm"}
                onClick={() =>
                  navigate(
                    PageLinks.inventoryPurchaseOrder.viewLetter(renderData?.id),
                  )
                }
              />
            </div>
          )
        );
      },
    },
    {
      title: "Total Price (Rs.)",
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
                  navigate(
                    PageLinks.inventoryPurchaseOrder.edit(renderData?.id),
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

export default PurchaseOrderTableColumn;
