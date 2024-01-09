export enum LanguageTypeEnum {
  ENGLISH = "en",
  NEPALI = "np",
}
export enum DateTypeEum {
  ENGLISH = "ad",
  NEPALI = "bs",
}
export enum WeekEnum {
  SUN = "SUN",
  MON = "MON",
  TUE = "TUE",
  WED = "WED",
  THUR = "THUR",
  FRI = "FRI",
  SAT = "SAT",
}
export interface PreferenceInterface {
  default_datepicker: DateTypeEum;
  default_date: DateTypeEum;
  weekend?: WeekEnum[];
  default_language: LanguageTypeEnum;
}
