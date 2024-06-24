import React, { useContext } from "react";
import { MySelectField, MyTextField } from "components";
import { OptionContext } from "context";
import {
  decodeInventoryProductOptionsHandler,
  decodeInventoryVendorOptionsHandler,
} from "utils";

function EditPurchaseOrderForm() {
  const {
    options: { inventoryProductOptions, inventoryVendorOptions },
  } = useContext(OptionContext);
  return (
    <div className={"grid grid-cols-2 gap-2 items-start"}>
      <MySelectField
        isRequired
        name={"vendor_id"}
        label={"Vendor"}
        option={{
          selectOptions: decodeInventoryVendorOptionsHandler(
            inventoryVendorOptions,
          ),
        }}
      />
      <MySelectField
        isRequired
        name={"product_id"}
        label={"Product"}
        option={{
          selectOptions: decodeInventoryProductOptionsHandler(
            inventoryProductOptions,
          ),
        }}
      />
      <MyTextField
        type={"number"}
        name={"price_per_unit"}
        label={"Price/unit"}
        placeholder={"eg: Rs.10"}
      />
      <MyTextField
        type={"number"}
        name={"qty"}
        label={"Quantity"}
        placeholder={"eg: 10"}
      />
    </div>
  );
}

export default EditPurchaseOrderForm;
