import { GradeGroupFieldInterface } from "./utils.interface";

export interface FeeCategoryInterface {
  id?: string;
  title: string;
  is_recurring?: boolean;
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
export enum FiscalMonthEnum {
  SHRAWAN = 1,
  BHADRA = 2,
  ASHWIN = 3,
  KARTIK = 4,
  MANGSIR = 5,
  POUSH = 6,
  MAGH = 7,
  FALGUN = 8,
  CHAITRA = 9,
  BAISHAKH = 10,
  JESTHA = 11,
  ASHAD = 12,
}
