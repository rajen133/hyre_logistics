import {
  DiscountAmountTypeEnum,
  CountryEnum,
  FiscalMonthEnum,
  GenderTypeEnum,
  MaritalStatusEnum,
  StaffInsuranceInterface,
  StaffLoanInterface,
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

export interface TaxRuleInterface {
  id?: string;
  base_amount: number;
  country: CountryEnum;
  marital_status: MaritalStatusEnum;
  max_amount: number;
  min_amount: number;
  tax_percentage: number;
  tax_slab: number;
  year: string;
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
  value_type: DiscountAmountTypeEnum;
}

export interface PayslipInterface {
  id: string;
  staff_id: string;
  year_id: string;
  month: FiscalMonthEnum;
  detail: {
    payroll_detail: {
      absent_days: number;
      absent_days_salary_deduction: number;
      deduction: any;
      details: {
        [name: string]: {
          earned: number;
          salary: number;
        };
      };
      emi: number;
      grade_amount: number;
      insurance: StaffInsuranceInterface[];
      loans: StaffLoanInterface[];
      paid_till_date: number;
      tax_details: {
        benefit_amount: number;
        tax_benefit: string;
      }[];
      tax_for_this_month: number;
      tax_paid_till_date: number;
      total_deduction_for_this_month: number;
      total_deduction_till_date: number;
      total_earned_amount: number;
      total_payable_amount: number;
      total_taxable_amount: number;
    };
    staff_detail: {
      account_no: string;
      bank_id: string;
      citizenship_no: string;
      first_name: string;
      position: string; // TODO: left in api res
      date_of_joining: string; // TODO: left in api res
      middle_name: string;
      gender: GenderTypeEnum;
      marital_status: MaritalStatusEnum;
      nationality: string;
      id: string;
      last_name: string;
    };
  };
  type: "salary";
}
