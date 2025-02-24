import { FiscalMonthEnum } from "interfaces";

export interface ExpensesItemInterface {
  topic: string;
  amount: number;
}
export interface ExpensesInterface {
  id: string;
  year_id: string;
  month: FiscalMonthEnum;
  expense: ExpensesItemInterface[];
}
