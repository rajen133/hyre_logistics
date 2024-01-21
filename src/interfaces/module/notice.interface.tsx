import { TargetEnum, EventVisibilityEnum } from "./event.interface";

export interface NoticeInterface {
  id: any;
  title: string;
  date: string;
  added_by_name: string;
  thumbnail: string;
  description: string;
  visibility: EventVisibilityEnum;
  target: TargetEnum;
  year_id: string;
  grade_id: string;
  section_id: string;
  seen_by: string[];
}

export interface SMSInterface {
  id: string;
  message: string;
  date: string;
  target: TargetEnum;
  delay: number;
  grade_id?: string;
  section_id?: string;
  invitees?: string[];
  recipients?: string;
}
