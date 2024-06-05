import { GenderTypeEnum, MaritalStatusEnum } from "interfaces";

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
  year_id: string;
  tax_slab: number;
  min_amount: number;
  max_amount: number;
  base_amount: number;
  gender: GenderTypeEnum;
  marital_status: MaritalStatusEnum;
  tax_percentage: number;
}
