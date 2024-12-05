import { lazy } from "react";

const FeeCategoryPage = lazy(() => import("./FeeCategoryPage"));
const EditFeeCategoryPage = lazy(() => import("./EditFeeCategoryPage"));
const GradeFeePage = lazy(() => import("./GradeFeePage"));
const EditGradeFeePage = lazy(() => import("./EditGradeFeePage"));
const DiscountGradeFeePage = lazy(() => import("./DiscountGradeFeePage"));
const GenerateInvoicePage = lazy(() => import("./GenerateInvoicePage"));
const InvoicePage = lazy(() => import("./InvoicePage"));
const InvoicePaymentPage = lazy(() => import("./InvoicePaymentPage"));
const PaymentListPage = lazy(() => import("./PaymentListPage"));
const BillSettingPage = lazy(() => import("./BillSettingPage"));
const EditBillSettingPage = lazy(() => import("./EditBillSettingPage"));
const DepositPage = lazy(() => import("./DepositPage"));
const EditDepositPage = lazy(() => import("./EditDepositPage"));

export {
  DepositPage,
  InvoicePaymentPage,
  FeeCategoryPage,
  EditFeeCategoryPage,
  GradeFeePage,
  EditGradeFeePage,
  GenerateInvoicePage,
  InvoicePage,
  DiscountGradeFeePage,
  PaymentListPage,
  BillSettingPage,
  EditBillSettingPage,
  EditDepositPage,
};
