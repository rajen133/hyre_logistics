import { YearTypeEnum } from "./general.enum";
export enum YearEnumStatus {
  ACTIVE = 1,
  IN_ACTIVE = 0,
}
export interface YearInterface {
  name: string;
  code: string;
  year_type_id: string;
  grade_id: string;
  status: YearEnumStatus;
  id: string;
  year_type: YearTypeInterface;
}

export interface YearTypeInterface {
  name: string;
  id: string;
  code: YearTypeEnum;
}
