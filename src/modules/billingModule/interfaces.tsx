import {
  DiscountAmountTypeEnum,
  FiscalMonthEnum,
  GradeFeeInterface,
  GradeGroupFormFieldInterface,
  InvoiceInterface,
  PaymentInterface,
  StudentBillDiscountInterface,
} from "interfaces";

export interface GradeFeeFormInterface extends GradeGroupFormFieldInterface {
  fees: GradeFeeInterface[];
}
export interface StudentDiscountFormInterface
  extends Partial<GradeGroupFormFieldInterface> {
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
