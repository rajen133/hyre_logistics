import { YearTypeEnum } from "./general.enum";

export interface YearInterface {
  name: string;
  code: string;
  year_type_id: string;
  grade_id: string;
  status: 1 | 0;
  id: string;
  year_type: YearTypeInterface;
}

export interface YearTypeInterface {
  name: string;
  id: string;
  code: YearTypeEnum;
}
