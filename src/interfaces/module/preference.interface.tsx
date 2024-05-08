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
export enum StudentIdCardTemplateEnum {
  VERTICAL = "vertical",
  HORIZONTAL = "horizontal",
}
export interface PreferenceInterface {
  default_datepicker: DateTypeEum;
  default_date: DateTypeEum;
  weekend?: WeekEnum[];
  marks_category?: MarkCategoryEnum[];
  default_language: LanguageTypeEnum;
  student_id_card?: {
    template?: StudentIdCardTemplateEnum;
    primary_color?: string;
    border_color?: string;
  };
  show_side_bar?: boolean;
  features?: {
    show_house: boolean;
    show_level: boolean;
    show_stream: boolean;
  };
}
