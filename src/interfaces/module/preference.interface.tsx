export enum LanguageTypeNum {
  ENGLISH = "english",
  NEPALI = "nepali",
}
export enum DateTypeNum {
  ENGLISH = "AD",
  NEPALI = "BS",
}
export interface PreferenceInterface {
  default_datepicker: DateTypeNum;
  default_date: LanguageTypeNum;
  default_language: LanguageTypeNum;
}

export interface UserPreferenceInterface {
  user_id: string;
  preference: PreferenceInterface[];
}
