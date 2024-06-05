import {
  BasicSalaryInterface,
  GenderTypeEnum,
  MaritalStatusEnum,
  PayTypeEnum,
  SalaryTopicInterface,
  TaxRuleInterface,
} from "interfaces";
import * as yup from "yup";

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
      gender: values?.gender || GenderTypeEnum.MALE,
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
