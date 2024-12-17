import { CountryEnum, YearTypeEnum } from "./general.enum";
export enum YearEnumStatus {
  ACTIVE = 1,
  IN_ACTIVE = 0,
}
export interface YearInterface {
  name: string;
  code: string;
  grade_id: string;
  status: YearEnumStatus;
  id: string;
  year_type: YearTypeEnum;
}
export interface FiscalYearInterface {
  id: string;
  name: string;
  added_by: string;
  year_type: YearTypeEnum | string;
  country: CountryEnum | string;
  status: "active" | "inactive";
}
