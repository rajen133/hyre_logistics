import React from "react";
import { Outlet } from "react-router-dom";

import VendorContextProvider, { VendorContext } from "./VendorContext";
import PurchaseOrderContextProvider, {
  PurchaseOrderContext,
} from "./PurchaseOrderContext";
import ProductContextProvider, { ProductContext } from "./ProductContext";
import ProductRequestContextProvider, {
  ProductRequestContext,
} from "./ProductRequestContext";

function ContextProvider() {
  return (
    <VendorContextProvider>
      <PurchaseOrderContextProvider>
        <ProductContextProvider>
          <ProductRequestContextProvider>
            <Outlet />
          </ProductRequestContextProvider>
        </ProductContextProvider>
      </PurchaseOrderContextProvider>
    </VendorContextProvider>
  );
}
export default ContextProvider;

export {
  VendorContext,
  PurchaseOrderContext,
  ProductContext,
  ProductRequestContext,
};
