import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  InventoryPurchaseOrderInterface,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

import { PurchaseOrderContext } from "../context";
import { OptionContext } from "context";
import { capitalizeAfterSpace, commaSeparator } from "utils";
import { getColorByStatus } from "../helpers";

function PurchaseOrderTableColumn(
  query?: any,
): TableColumnInterface<InventoryPurchaseOrderInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(PurchaseOrderContext);
  const {
    optionObjects: {
      inventoryVendorOptionsObject,
      inventoryProductOptionsObject,
    },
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
        const color = getColorByStatus(renderData?.status);
        return (
          <div>
            <span
              style={{
                backgroundColor: color,
              }}
              className={`text-[12px] text-white text-center px-2 py-1 rounded-full`}
            >
              {capitalizeAfterSpace(renderData?.status)}
            </span>
          </div>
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
