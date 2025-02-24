import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  PurchaseOrderInterface,
  PurchaseOrderStatusEnum,
  StatusColorEnum,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook } from "hooks";
import {
  MyButton,
  MyMoreOptionButton,
  StatusButton,
  UserTableProfile,
} from "components";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

import { PurchaseOrderContext } from "../context";
import { OptionContext } from "context";
import moment from "moment";
import { getInventoryStatusColor } from "../helpers";

function PurchaseOrderTableColumn({
  listType,
  query,
}: {
  listType: PurchaseOrderStatusEnum;
  query: any;
}): TableColumnInterface<PurchaseOrderInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
    changePurchaseOrderStatusHandler,
  } = useContext(PurchaseOrderContext);
  const {
    optionObjects: { inventoryVendorOptionsObject, usersOptionsObject },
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
      title: "Vendor",
      render(renderData) {
        return (
          <UserTableProfile
            details={{
              firstName:
                inventoryVendorOptionsObject?.[renderData?.vendor_id]?.name,
            }}
          />
        );
      },
    },
    {
      title: "Products",
      render(renderData) {
        return <span>{renderData?.purchase_order?.length}</span>;
      },
    },
    listType !== PurchaseOrderStatusEnum.PENDING && {
      title:
        listType === PurchaseOrderStatusEnum.DECLINED
          ? "Declined at"
          : "Approved at",
      render(renderData) {
        return (
          <span>{moment(renderData?.approved_at).format("YYYY-MM-DD")}</span>
        );
      },
    },
    listType !== PurchaseOrderStatusEnum.PENDING && {
      title:
        listType === PurchaseOrderStatusEnum.DECLINED
          ? "Declined by"
          : "Approved By",
      render(renderData) {
        return (
          <UserTableProfile
            details={{
              firstName: usersOptionsObject?.[renderData?.approved_by]?.name,
              role: usersOptionsObject?.[renderData?.approved_by]?.type,
            }}
          />
        );
      },
    },

    {
      title: "Status",
      render(renderData) {
        return (
          <StatusButton
            isDisabled={!canApprove}
            status={[
              {
                hide: true,
                color: getInventoryStatusColor(PurchaseOrderStatusEnum.PENDING),
                label: "Pending",
                value: PurchaseOrderStatusEnum.PENDING,
              },
              {
                hide: [
                  PurchaseOrderStatusEnum.APPROVED,
                  PurchaseOrderStatusEnum.RECEIVED,
                  PurchaseOrderStatusEnum.DECLINED,
                ]?.some((e) => e == renderData?.status), // hide on this status tab
                color: getInventoryStatusColor(
                  PurchaseOrderStatusEnum.APPROVED,
                ),
                label: "Approved",
                value: PurchaseOrderStatusEnum.APPROVED,
              },
              {
                hide: [
                  PurchaseOrderStatusEnum.PENDING,
                  PurchaseOrderStatusEnum.DECLINED,
                  PurchaseOrderStatusEnum.RECEIVED,
                ]?.some((e) => e == renderData?.status), // hide on this status tab
                color: getInventoryStatusColor(
                  PurchaseOrderStatusEnum.RECEIVED,
                ),
                label: "Received",
                value: PurchaseOrderStatusEnum.RECEIVED,
              },
              {
                hide: [
                  PurchaseOrderStatusEnum.DECLINED,
                  PurchaseOrderStatusEnum.RECEIVED,
                  PurchaseOrderStatusEnum.APPROVED,
                ]?.some((e) => e == renderData?.status), // hide on this status tab
                color: getInventoryStatusColor(
                  PurchaseOrderStatusEnum.DECLINED,
                ),
                label: "Declined",
                value: PurchaseOrderStatusEnum.DECLINED,
              },
            ]}
            active={renderData?.status}
            onChangeHandler={(selectedValue: PurchaseOrderStatusEnum) => {
              changePurchaseOrderStatusHandler(renderData?.id, selectedValue, {
                onSuccess(payload?: any): any {
                  getListsHandler(query);
                },
              });
            }}
          />
        );
      },
    },
    (listType === PurchaseOrderStatusEnum.APPROVED ||
      listType === PurchaseOrderStatusEnum.RECEIVED) && {
      title: "Letter",
      render(renderData) {
        return (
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
        );
      },
    },

    listType === PurchaseOrderStatusEnum.PENDING && {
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
