export enum EventVisibilityEnum {
  OPEN = 1,
  CLOSE = 2,
}
export enum EventTypeEnum {
  HOLIDAY = 1,
  EVENTS = 2,
}
export enum TargetEnum {
  ALL = 1,
  STUDENTS = 2,
  TEACHERS = 3,
  OTHER_STAFFS = 4,
  ALL_STAFFS = 5,
}
export interface EventInterface {
  id: string;
  title: string;
  description: string;
  date: Date;
  start_time: string;
  end_time: string;
  visibility: EventVisibilityEnum;
  event_type: EventTypeEnum;
  compulsory_to_attend: number;
  target: TargetEnum;
  year_id: string;
  grade_id: string;
  section_id: string;
  invitees: string[];

  all_day_event: number;
  thumbnail: string;
}
export enum DefaultHoliday {
  SAT = "SAT",
}
