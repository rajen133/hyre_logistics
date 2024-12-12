import {
  AmountTypeEnum,
  FiscalMonthEnum,
  GenderTypeEnum,
  MaritalStatusEnum,
} from "interfaces";

export enum PayTypeEnum {
  MONTHLY = "monthly",
  DAILY = "daily",
  HOURLY = "hourly",
}

export interface SalaryTopicInterface {
  salary_category_id: string;
  id: string;
  pay_type: PayTypeEnum;
  topic: string;
  festival_allowance: boolean;
  taxable: boolean;
  overtime: boolean;
  is_recurring: boolean;
}

export interface BasicSalaryInterface {
  id: string;
  year_id: string;
  salary_topic_id: string;
  basic_salary: number;
}
export interface PayslipInterface {
  id: string;
  year_id: string;
  salary_topic_id: string;
  basic_salary: number;
  month: FiscalMonthEnum;
  staff_id: string;
}

export interface TaxRuleInterface {
  id?: string;
  year_id: string;
  tax_slab: number;
  min_amount: number;
  max_amount: number;
  base_amount: number;
  gender: GenderTypeEnum;
  marital_status: string;
  tax_percentage: number;
}

export enum PolicyTypeEnum {
  DEDUCTION = "deduction",
}
export interface RulePolicyInterface {
  id: string;
  year_id: string;
  policy_type: PolicyTypeEnum;
  policy: string;
  value: number;
  value_type: AmountTypeEnum;
}
