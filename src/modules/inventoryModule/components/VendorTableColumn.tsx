import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  InventoryVendorInterface,
  TableColumnInterface,
} from "interfaces";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton, UserTableProfile } from "components";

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
  const canDelete = checkHaveAccess(BusinessPermissionEnum.VENDOR_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.VENDOR_UPDATE);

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
        return (
          <UserTableProfile
            details={{
              firstName: renderData?.name,
            }}
          />
        );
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
      title: "PAN",
      render(renderData) {
        return <span>{renderData?.pan}</span>;
      },
    },
    {
      title: "VAT",
      render(renderData) {
        return <span>{renderData?.vat}</span>;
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
