import { lazy } from "react";

const IDCardTemplate_Vertical = lazy(() => import("./IDCardTemplate_Vertical"));
const IDCardTemplate_Horizontal = lazy(
  () => import("./IDCardTemplate_Horizontal"),
);
const AdmitCardTemplate = lazy(() => import("./AdmitCardTemplate"));
const StudentInvoiceTemplate = lazy(() => import("./StudentInvoiceTemplate"));

export {
  IDCardTemplate_Vertical,
  IDCardTemplate_Horizontal,
  AdmitCardTemplate,
  StudentInvoiceTemplate,
};
