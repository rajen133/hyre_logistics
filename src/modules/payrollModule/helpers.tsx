import {
  AmountTypeEnum,
  BasicSalaryInterface,
  FiscalMonthEnum,
  PayslipInterface,
  PayTypeEnum,
  PolicyTypeEnum,
  RulePolicyInterface,
  SalaryTopicInterface,
  StaffInsuranceInterface,
  StaffLoanInterface,
  StaffSalaryInterface,
  TaxRuleInterface,
} from "interfaces";
import * as yup from "yup";
import { validateDateHandler } from "utils";

export const SalaryTopicFormik = {
  initialValues: (values?: Partial<SalaryTopicInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      salary_category_id: values?.salary_category_id,
      pay_type: values?.pay_type || PayTypeEnum.MONTHLY,
      topic: values?.topic || "",
      festival_allowance: values?.festival_allowance || false,
      taxable: values?.taxable || false,
      overtime: values?.overtime || false,
      is_recurring: values?.is_recurring || false,
    };
  },
  validationSchema: yup.object().shape({
    salary_category_id: yup.string().required("Salary category is required"),
    pay_type: yup.string().required("Pay type is required"),
    topic: yup.string().required("Topic is required"),
  }),
};

export const BasicSalaryFormik = {
  initialValues: (values?: Partial<BasicSalaryInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      basic_salary: values?.basic_salary,
      salary_topic_id: values?.salary_topic_id,
      year_id: values?.year_id,
    };
  },
  validationSchema: yup.object().shape({
    year_id: yup.string().required("Year is required"),
    salary_topic_id: yup.string().required("Salary topic is required"),
    basic_salary: yup
      .number()
      .min(0, "should be greater than 0")
      .typeError("Invalid")
      .required("Topic is required"),
  }),
};

export const TaxRuleFormik = {
  initialValues: (values?: Partial<TaxRuleInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      year_id: values?.year_id,
      tax_slab: values?.tax_slab,
      min_amount: values?.min_amount,
      max_amount: values?.max_amount,
      base_amount: values?.base_amount,
      marital_status: values?.marital_status || "married",
      tax_percentage: values?.tax_percentage,
    };
  },
  validationSchema: yup.object().shape({
    year_id: yup.string().required("Year is required"),
    min_amount: yup
      .number()
      .min(0, "should be greater than 0")
      .typeError("Invalid")
      .required("Topic is required"),
    tax_slab: yup
      .number()
      .min(0, "should be greater than 0")
      .typeError("Invalid")
      .required("Tax slab is required"),
    max_amount: yup
      .number()
      .min(0, "should be greater than 0")
      .typeError("Invalid")
      .required("Max amount is required"),
    base_amount: yup
      .number()
      .min(0, "should be greater than 0")
      .typeError("Invalid")
      .required("Base amount is required"),
    tax_percentage: yup
      .number()
      .min(0, "should be greater than or equal to 0")
      .max(1000, "should be less than or equal to 100")
      .typeError("Invalid")
      .required("Tax percentage is required"),
  }),
};
export const RulePolicyFormik = {
  initialValues: (values?: Partial<RulePolicyInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      year_id: values?.year_id || "",
      policy_type: values?.policy_type || PolicyTypeEnum.DEDUCTION,
      policy: values?.policy,
      value: values?.value,
      value_type: values?.value_type || AmountTypeEnum.PERCENTAGE,
    };
  },
  validationSchema: yup.object().shape({
    year_id: yup.string().required("Year is required"),
    policy_type: yup.string().required("Policy type is required"),
    policy: yup.string().required("Policy is required"),
    value_type: yup.string().required("Value type is required"),
    value: yup
      .number()
      .min(0, "should be greater than 0")
      .typeError("Invalid")
      .required("Value is required"),
  }),
};
export const StaffSalaryFormik = {
  initialValues: (values?: Partial<StaffSalaryInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      staff_id: values?.staff_id,
      salary_topic_id: values?.salary_topic_id || "",
      amount: values?.amount || "",
      year_id: values?.year_id || "",
      month: values?.month || FiscalMonthEnum.SHRAWAN,
    };
  },
  validationSchema: yup.object().shape({
    staff_id: yup.string().required("Staff is required"),
    salary_topic_id: yup.string().required("Topic is required"),
    year_id: yup.string().required("Year is required"),
    month: yup.string().required("Month is required"),
    amount: yup
      .number()
      .typeError("Invalid")
      .min(0, "Invalid")
      .required("Amount is required"),
  }),
};
export const PayslipFormik = {
  initialValues: (values?: Partial<PayslipInterface>) => {
    return {
      // staff_id: [values?.staff_id],
      year_id: values?.year_id || "",
      month: values?.month || FiscalMonthEnum.SHRAWAN,
      payslip_type: "salary",
      fiscal_year: "2080/81",
    };
  },
  validationSchema: yup.object().shape({
    // staff_id: yup.array().of(yup.string()),
    year_id: yup.string().required("Year is required"),
    month: yup.string().required("Month is required"),
  }),
};
export const StaffInsuranceFormik = {
  initialValues: (values?: Partial<StaffInsuranceInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      staff_id: values?.staff_id,
      insurance_company_name: values?.insurance_company_name,
      policy_no: values?.policy_no,
      start_date: values?.start_date,
      till_date: values?.till_date,
      premium_amount: values?.premium_amount,
    };
  },
  validationSchema: yup.object().shape({
    staff_id: yup.string().required("Staff is required"),
    insurance_company_name: yup
      .string()
      .required("Insurance company is required"),
    policy_no: yup.string().required("Policy number is required"),
    start_date: yup.string().required("Start date is required"),
    till_date: yup
      .string()
      .test("custom-validation", "Invalid field value", function (value) {
        const { message, isError } = validateDateHandler(value, {
          minDate: this.parent.start_date,
        });
        return (
          !isError ||
          this.createError({
            path: "till_date",
            message: message,
          })
        );
      })
      .required("Till date is required"),
    premium_amount: yup
      .number()
      .typeError("Invalid")
      .min(0, "Invalid")
      .required("Amount is required"),
  }),
};
export const StaffLoanFormik = {
  initialValues: (values?: Partial<StaffLoanInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),

      staff_id: values?.staff_id,
      bank_id: values?.bank_id,
      purpose_of_loan: values?.purpose_of_loan,
      loan_amount: values?.loan_amount,
      emi_amount: values?.emi_amount,
      payback_time: values?.payback_time,
      issued_on: values?.issued_on,
      expired_on: values?.expired_on,
    };
  },
  validationSchema: yup.object().shape({
    staff_id: yup.string().required("Staff is required"),
    bank_id: yup.string().required("Bank is required"),
    purpose_of_loan: yup.string().required("Purpose is required"),
    loan_amount: yup
      .number()
      .typeError("Invalid")
      .min(0, "Invalid")
      .required("Loan amount is required"),
    emi_amount: yup
      .number()
      .typeError("Invalid")
      .min(0, "Invalid")
      .required("EMI amount is required"),
    payback_time: yup
      .number()
      .typeError("Invalid")
      .min(0, "Invalid")
      .required("Payback time is required"),
    issued_on: yup.string().required("Issued on is required"),
    expired_on: yup
      .string()
      .test("custom-validation", "Invalid field value", function (value) {
        const { message, isError } = validateDateHandler(value, {
          minDate: this.parent.issued_on,
        });

        return (
          !isError ||
          this.createError({
            path: "expired_on",
            message: message,
          })
        );
      })
      .required("Expired on is required"),
  }),
};
