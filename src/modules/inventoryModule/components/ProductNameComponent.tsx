import React, { useContext } from "react";
import { OptionContext } from "context";
import { DisplayImageComponent } from "components";

function ProductNameComponent(props: { id: string }) {
  const {
    optionObjects: { inventoryProductOptionsObject },
  } = useContext(OptionContext);
  const productDetails = inventoryProductOptionsObject?.[props?.id];
  return (
    <div className={"flex items-center gap-2"}>
      <DisplayImageComponent
        name={productDetails?.name}
        imagePath={productDetails?.image?.cover}
      />
      <div className={"flex flex-col"}>
        <span className={"font-displaySemiBold"}>
          {productDetails?.name || "Unknown"}
        </span>
        {productDetails?.sku && (
          <div className={"text-red-500 text-[10px] "}>
            {productDetails?.sku}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductNameComponent;
