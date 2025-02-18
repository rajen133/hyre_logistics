import { GradeGroupFormFieldInterface } from "./utils.interface";

export enum EventVisibilityEnum {
  OPEN = "open",
  CLOSE = "close",
}
export enum EventTypeEnum {
  HOLIDAY = 1,
  EVENTS = 2,
}
export enum TargetEnum {
  ALL = "all",
  STUDENTS = "student",
  TEACHERS = "teacher",
  OTHER_STAFFS = "other staff",
  ALL_STAFFS = "staff",
  OTHERS = "others",
  STUDENT_TEACHER = "student and teacher",
  PARENTS = "parents",
}
export interface EventInterface extends GradeGroupFormFieldInterface {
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
