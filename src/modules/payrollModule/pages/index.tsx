import { lazy } from "react";

const SalaryTopicPage = lazy(() => import("./SalaryTopicPage"));
const EditSalaryTopicPage = lazy(() => import("./EditSalaryTopicPage"));
const EditBasicSalaryPage = lazy(() => import("./EditBasicSalaryPage"));
const BasicSalaryPage = lazy(() => import("./BasicSalaryPage"));
const EditTaxRulePage = lazy(() => import("./EditTaxRulePage"));
const TaxRulePage = lazy(() => import("./TaxRulePage"));
const RulePolicyPage = lazy(() => import("./RulePolicyPage"));
const EditRulePolicyPage = lazy(() => import("./EditRulePolicyPage"));
const EmployeeBenefitsAndPayroll = lazy(
  () => import("./EmployeeBenefitsAndPayroll"),
);
const InsurancePage = lazy(() => import("./InsurancePage"));
const LoanPage = lazy(() => import("./LoanPage"));
const SalaryPage = lazy(() => import("./SalaryPage"));
const EditSalaryPage = lazy(() => import("./EditSalaryPage"));
const EditLoanPage = lazy(() => import("./EditLoanPage"));
const EditInsurancePage = lazy(() => import("./EditInsurancePage"));
const PayslipPage = lazy(() => import("./PayslipPage"));
const GeneratePaySlipPage = lazy(() => import("./GeneratePaySlipPage"));

export {
  SalaryTopicPage,
  EditSalaryTopicPage,
  BasicSalaryPage,
  EditBasicSalaryPage,
  EditTaxRulePage,
  TaxRulePage,
  RulePolicyPage,
  EditRulePolicyPage,
  EmployeeBenefitsAndPayroll,
  InsurancePage,
  LoanPage,
  SalaryPage,
  EditLoanPage,
  EditInsurancePage,
  EditSalaryPage,
  PayslipPage,
  GeneratePaySlipPage,
};
