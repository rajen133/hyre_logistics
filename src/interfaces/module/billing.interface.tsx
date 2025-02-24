import { GradeGroupFormFieldInterface } from "./utils.interface";
import { FiscalMonthEnum } from "../system";
import { StudentInterface } from "./student.interface";
import { RoleTypeEnum } from "./profile.interface";
import { ProductRequestInterface } from "./inventory.interface";

export interface FeeCategoryInterface {
  id?: string;
  title: string;
  is_recurring?: boolean;
  is_taxable?: boolean;
}
export interface StudentBillDiscountInterface
  extends Partial<GradeGroupFormFieldInterface> {
  id?: string;
  fee_category_id?: string;
  student_id?: string;
  total: number; // Discount amount
  discount_type?: DiscountAmountTypeEnum;
  discount_mode?: BillDiscountModeTypeEnum;
  month?: FiscalMonthEnum;

  // just for form
  fee_amount?: number;
  discount?: number; // can be in percentage or amount
}
export interface StudentBillDiscountInterface
  extends Partial<GradeGroupFormFieldInterface> {
  id?: string;
  fee_category_id?: string;
  student_id?: string;
  amount: number; // Discount amount
  discount_type?: DiscountAmountTypeEnum;
  discount_mode?: BillDiscountModeTypeEnum;
  month?: FiscalMonthEnum;

  // just for form
  fee_amount?: number;
  discount?: number; // can be in percentage or amount
}

export interface GradeFeeInterface extends GradeGroupFormFieldInterface {
  id?: string;
  fee_category_id: string;
  amount: number;
  is_recurring?: boolean;
  is_taxable?: boolean;
  months?: FiscalMonthEnum[];

  // only for student discount
  discount?: Partial<StudentBillDiscountInterface>;
}

export enum DiscountAmountTypeEnum {
  AMOUNT = "fixed-amount",
  PERCENTAGE = "percentage",
}
export enum BillDiscountModeTypeEnum {
  PRORATED = "prorated",
  ONE_TIME = "one-time",
}

export interface InvoiceInterface {
  id: string;
  month: FiscalMonthEnum;
  year_id: string;
  student_id: string;
  invoice_no: string;
  invoice: {
    due_date: string;
    fees: Record<
      string,
      {
        amount: number;
        fee_category_id: string;
        title: string;
        payable_amount: string;
        product_detail?: ProductRequestInterface;
      }
    >;
    discount: Record<
      string,
      {
        amount: number;
        fee_category_id: string;
        title: string;
      }
    >;
    student: Partial<StudentInterface>;
    taxable_amount: number;
    total_discount: number;
    total_fees: number;
    total_payable_amount: number;
    total_tax: number;
    total_paid_amount: number;
    total_taxable_discount: number;

    total_invoice_amount?: number;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string;
  deleted_by: string;
  generated_at: string;
  printed_at: string;
  print_history: any[];
  generate_history: any[];
  added_by: string;

  audit: any[];
}

export enum PaymentMethodEnum {
  CASH = "cash",
  BANK = "bank",
}
export enum TransactionTypeEnum {
  CREDIT = "cr",
  DEBIT = "dr",
}
export interface PaymentInterface
  extends Partial<GradeGroupFormFieldInterface> {
  id: string;
  type: TransactionTypeEnum;
  month: FiscalMonthEnum;
  year_id: string;
  student_id: string;
  invoice_no: string;
  amount: number;
  paid_at: string;
  receipt_no?: string;
  remaining_amount?: number;
  paid_by: {
    contact_number: string;
    name: string;
    paid_at: string;
    payment_method?: PaymentMethodEnum;
    bank_id?: string;
    ref_number?: string;
    remarks?: string;
  };
  created_at: string;
  updated_at: string;
  added_by: string;
  invoice?: InvoiceInterface;
  // just for form
  months?: FiscalMonthEnum[];
}

export enum BillSettingTypeEnum {
  FINE = "fine",
}
export enum BillSettingScopeEnum {
  ALL = "*",
  GRADE = "grade",
  INDIVIDUAL = "individual",
}
export interface BillSettingInterface extends GradeGroupFormFieldInterface {
  id: string;
  type: BillSettingTypeEnum;
  scope: BillSettingScopeEnum;
  setting: {
    base_fee: number;
    daily_fee: number;
  };
}

export enum DepositTypeEnum {
  DEPOSIT = "deposit",
  WITHDRAW = "withdraw",
}
export interface DepositInterface {
  id: string;
  student_id: string;
  amount: number;
  type: DepositTypeEnum;
  deposited_by: string;
  contact_no: string;
  created_at: string;
  updated_at: string;
  deleted_at: string;
  deleted_by: string;
  added_by: string;
  audit: {
    amount: number;
    contact_no: string;
    deposited_by: string;
    deposited_on: string;
    id: string;
    name: string;
    type: DepositTypeEnum;
    user_type: RoleTypeEnum;
  }[];
}

export interface IncomePredictInterface {
  year_id: string;
  month: FiscalMonthEnum;
  predicted: number;
  actual: number;
  discount: number;
}
