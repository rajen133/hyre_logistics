import { lazy } from "react";

const EditVendorPage = lazy(() => import("./EditVendorPage"));
const EditProductPage = lazy(() => import("./EditProductPage"));
const EditPurchaseOrderPage = lazy(() => import("./EditPurchaseOrderPage"));

const ProductPage = lazy(() => import("./ProductPage"));
const VendorPage = lazy(() => import("./VendorPage"));
const PurchaseOrderPage = lazy(() => import("./PurchaseOrderPage"));
const EditProductRequestPage = lazy(() => import("./EditProductRequestPage"));
const ProductRequestPage = lazy(() => import("./ProductRequestPage"));
const InventoryReportPage = lazy(() => import("./InventoryReportPage"));

const ProductRequestBillingPage = lazy(
  () => import("./ProductRequestBillingPage"),
);
const SalesReportPage = lazy(() => import("./SalesReportPage"));

export {
  ProductPage,
  VendorPage,
  PurchaseOrderPage,
  EditVendorPage,
  EditPurchaseOrderPage,
  EditProductPage,
  EditProductRequestPage,
  ProductRequestPage,
  ProductRequestBillingPage,
  SalesReportPage,
  InventoryReportPage,
};
