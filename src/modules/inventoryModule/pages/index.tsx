import { lazy } from "react";

const EditVendorPage = lazy(() => import("./EditVendorPage"));
const EditProductPage = lazy(() => import("./EditProductPage"));
const EditPurchaseOrderPage = lazy(() => import("./EditPurchaseOrderPage"));

const ProductPage = lazy(() => import("./ProductPage"));
const VendorPage = lazy(() => import("./VendorPage"));
const PurchaseOrderPage = lazy(() => import("./PurchaseOrderPage"));

export {
  ProductPage,
  VendorPage,
  PurchaseOrderPage,
  EditVendorPage,
  EditPurchaseOrderPage,
  EditProductPage,
};
