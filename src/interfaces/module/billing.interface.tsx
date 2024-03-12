import { GradeGroupFieldInterface } from "./utils.interface";

export interface FeeCategoryInterface {
  id?: string;
  title: string;
  is_recurring?: boolean;
}

export interface GradeFeeInterface extends GradeGroupFieldInterface {
  id?: string;
  fee_category_id: string;
  amount: number;
}
