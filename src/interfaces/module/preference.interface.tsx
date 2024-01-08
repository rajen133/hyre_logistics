export enum LanguageTypeEnum {
  ENGLISH = "en",
  NEPALI = "np",
}
export enum DateTypeEum {
  ENGLISH = "ad",
  NEPALI = "bs",
}
export interface PreferenceInterface {
  default_datepicker: DateTypeEum;
  default_date: DateTypeEum;
  default_language: LanguageTypeEnum;
}
