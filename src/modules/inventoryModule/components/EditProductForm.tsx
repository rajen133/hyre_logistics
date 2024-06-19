import React from "react";
import { MyTextField } from "components";

function EditProductForm() {
  return (
    <div className={"grid grid-cols-2 gap-2 items-start"}>
      <MyTextField
        isRequired
        name={"name"}
        label={"Name"}
        placeholder={"eg: Book"}
      />{" "}
      <MyTextField
        isRequired
        name={"sku"}
        label={"Stock Keeping Unit (SKU)"}
        placeholder={"eg: ZVCEUQU"}
      />
      <MyTextField
        type={"number"}
        name={"stocked_qty"}
        label={"Stocked Quantity"}
        placeholder={"eg: 10"}
      />
      <MyTextField
        type={"number"}
        name={"price"}
        label={"Price / unit"}
        placeholder={"eg: Rs.10"}
      />
    </div>
  );
}

export default EditProductForm;
