import { lazy } from "react";

const SalaryTopicPage = lazy(() => import("./SalaryTopicPage"));
const EditSalaryTopicPage = lazy(() => import("./EditSalaryTopicPage"));
const EditBasicSalaryPage = lazy(() => import("./EditBasicSalaryPage"));
const BasicSalaryPage = lazy(() => import("./BasicSalaryPage"));
const EditTaxRulePage = lazy(() => import("./EditTaxRulePage"));
const TaxRulePage = lazy(() => import("./TaxRulePage"));

export {
  SalaryTopicPage,
  EditSalaryTopicPage,
  BasicSalaryPage,
  EditBasicSalaryPage,
  EditTaxRulePage,
  TaxRulePage,
};
