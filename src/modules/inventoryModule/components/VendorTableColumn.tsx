import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  InventoryVendorInterface,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

import { VendorContext } from "../context";

function VendorTableColumn(
  query?: any,
): TableColumnInterface<InventoryVendorInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(VendorContext);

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
      title: "Email",
      render(renderData) {
        return <span>{renderData?.email}</span>;
      },
    },
    {
      title: "Address",
      render(renderData) {
        return <span>{renderData?.address}</span>;
      },
    },
    {
      title: "Contact Number",
      render(renderData) {
        return <span>{renderData?.contact_no}</span>;
      },
    },
    {
      title: "Contact Person",
      render(renderData) {
        return <span>{renderData?.contact_person}</span>;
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
                  navigate(PageLinks.inventoryVendor.edit(renderData?.id));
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

export default VendorTableColumn;
