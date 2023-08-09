export interface YearInterface {
  name: string;
  code: string;
  year_type_id: string;
  grade_id: string;
  id: string;
  year_type: YearTypeInterface;
}

export interface YearTypeInterface {
  name: string;
  id: string;
  code: string;
}
