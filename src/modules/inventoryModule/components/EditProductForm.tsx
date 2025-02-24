import React from "react";
import { MyTextField, MyTextAreaInput, MyUploadFile } from "components";

function EditProductForm({ isEdit }: { isEdit: boolean }) {
  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-2 gap-5"}>
        <div className={"flex flex-col gap-5"}>
          <MyTextField
            isRequired
            name={"name"}
            label={"Name"}
            placeholder={"eg: Book"}
          />
          <MyTextField
            isRequired
            name={"sku"}
            label={"Stock Keeping Unit (SKU)"}
            placeholder={"eg: type-color-size"}
          />
        </div>
        <MyUploadFile documentType={"image"} name={"image.cover"} />
      </div>
      <div className={"grid items-start gap-5 grid-cols-3"}>
        <MyTextField
          isRequired
          name={"unit"}
          label={"Unit"}
          placeholder={"eg: kg"}
        />
        <MyTextField
          isRequired
          type={"number"}
          name={"price"}
          label={"Price / unit"}
          placeholder={"eg: Rs.10"}
        />
        {!isEdit && (
          <MyTextField
            isRequired
            type={"number"}
            name={"stocked_qty"}
            label={"Opening Stock"}
            placeholder={"eg: 10"}
          />
        )}
      </div>
      <div className={"grid grid-cols-3 gap-5"}>
        <div className={"col-span-2"}>
          <MyTextAreaInput name={"description"} label={"Description"} />
        </div>
      </div>
    </div>
  );
}

export default EditProductForm;
