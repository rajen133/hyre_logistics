import {
  DiscountAmountTypeEnum,
  FiscalMonthEnum,
  GradeFeeInterface,
  GradeGroupFieldInterface,
  InvoiceInterface,
  PaymentInterface,
  StudentBillDiscountInterface,
} from "interfaces";

export interface GradeFeeFormInterface extends GradeGroupFieldInterface {
  fees: GradeFeeInterface[];
}
export interface StudentDiscountFormInterface
  extends Partial<GradeGroupFieldInterface> {
  months: []; // fiscal months
  student_id: string; // selected student
  discount_type: DiscountAmountTypeEnum;
  discountable_fees: Partial<StudentBillDiscountInterface>[];
}

export interface GradeFeeAlongWithDiscountInterface {
  month: FiscalMonthEnum;
  fees?: Partial<GradeFeeInterface>[];
}

export interface InvoiceAlongWithPaymentInterface extends InvoiceInterface {
  payments?: PaymentInterface[];
}
