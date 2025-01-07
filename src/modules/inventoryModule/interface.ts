import { DiscountAmountTypeEnum, FiscalMonthEnum } from "interfaces";

export interface ProductRequestFormInterface {
  type: "cr";
  year_id: string;
  student_id: string;
  request_id: string;
  fee_category_id: string;
  amount: number;
  month: FiscalMonthEnum;
  products: {
    id: string;
    name: string;
    price_per_unit: number;
    qty: number;
    discount: number;
  }[];
  discount_type: DiscountAmountTypeEnum;
  paid_by: {
    name: string;
    contact_number: string;
  };
}
