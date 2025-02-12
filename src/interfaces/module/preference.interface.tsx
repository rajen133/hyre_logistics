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
export enum WeekDayEnum {
  SUN = "sunday",
  MON = "monday",
  TUE = "tuesday",
  WED = "wednesday",
  THUR = "thursday",
  FRI = "friday",
  SAT = "saturday",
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
  minimum_staff_age_requirement?: number;
  minimum_student_age_requirement?: number;
  student_id_card?: {
    template?: StudentIdCardTemplateEnum;
    primary_color?: string;
    border_color?: string;
  };
  hide_side_bar?: boolean;
  features?: {
    show_house: boolean;
    show_level: boolean;
    show_stream: boolean;
  };
  local_level_managed: boolean;
  skip_holiday: boolean;
  allowed_leave_per_annum: { sick_leave: number; annual_leave: number };
}
