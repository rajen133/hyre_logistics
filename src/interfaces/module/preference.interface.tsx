export enum LanguageTypeEnum {
  ENGLISH = "en",
  NEPALI = "np",
}
export enum DateTypeEum {
  ENGLISH = "ad",
  NEPALI = "bs",
}
export enum MarkCategoryEnum {
  THEORY = "th",
  PRACTICAL = "pr",
  CAS = "cas",
}
export enum WeekEnum {
  SUN,
  MON,
  TUE,
  WED,
  THUR,
  FRI,
  SAT,
}
export interface PreferenceInterface {
  default_datepicker: DateTypeEum;
  default_date: DateTypeEum;
  weekend?: WeekEnum[];
  marks_category?: MarkCategoryEnum[];
  default_language: LanguageTypeEnum;
}
