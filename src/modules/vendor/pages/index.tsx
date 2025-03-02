import { lazy } from "react";

const EditVendorPage = lazy(() => import("./EditVendorPage"));
const VendorPage = lazy(() => import("./VendorPage"));

export { VendorPage, EditVendorPage };
