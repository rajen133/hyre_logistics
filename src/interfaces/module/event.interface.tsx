import { GradeGroupFieldInterface } from "./utils.interface";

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
  OTHERS = 6,
}
export interface EventInterface extends GradeGroupFieldInterface {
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
  invitees: string[];

  all_day_event: number;
  thumbnail: string;
}
