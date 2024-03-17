import { GradeGroupFieldInterface } from "./utils.interface";
import { FiscalMonthEnum } from "../system";
import { StudentInterface } from "./student.interface";

export interface FeeCategoryInterface {
  id?: string;
  title: string;
  is_recurring?: boolean;
  is_taxable?: boolean;
}
export interface StudentBillDiscountInterface
  extends Partial<GradeGroupFieldInterface> {
  id?: string;
  fee_category_id?: string;
  student_id?: string;
  amount: number; // Discount amount
  discount_type?: BillDiscountTypeEnum;
  discount_mode?: BillDiscountModeTypeEnum;
  month?: FiscalMonthEnum;

  // just for form
  fee_amount?: number;
  discount?: number; // can be in percentage or amount
}
export interface StudentBillDiscountInterface
  extends Partial<GradeGroupFieldInterface> {
  id?: string;
  fee_category_id?: string;
  student_id?: string;
  amount: number; // Discount amount
  discount_type?: BillDiscountTypeEnum;
  discount_mode?: BillDiscountModeTypeEnum;
  month?: FiscalMonthEnum;

  // just for form
  fee_amount?: number;
  discount?: number; // can be in percentage or amount
}

export interface GradeFeeInterface extends GradeGroupFieldInterface {
  id?: string;
  fee_category_id: string;
  amount: number;
  is_recurring?: boolean;
  is_taxable?: boolean;
  months?: FiscalMonthEnum[];

  // only for student discount
  discount?: Partial<StudentBillDiscountInterface>;
}

export enum BillDiscountTypeEnum {
  AMOUNT = "fixed-amount",
  PERCENTAGE = "percentage",
}
export enum BillDiscountModeTypeEnum {
  PRORATED = "prorated",
  ONE_TIME = "one-time",
}

export interface InvoiceInterface extends GradeGroupFieldInterface {
  id: string;
  month: FiscalMonthEnum;
  student_id: string;
  invoice_no: string;
  invoice: {
    fees: {
      [category: string]: {
        amount: number;
        fee_category_id: string;
        title: string;
      };
    };
    discount: {
      [category: string]: {
        amount: number;
        fee_category_id: string;
        title: string;
      };
    };
    student: Partial<StudentInterface>;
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
