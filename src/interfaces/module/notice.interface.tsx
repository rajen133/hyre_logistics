import { EventTargetEnum, EventVisibilityEnum } from "./event.interface";

export interface NoticeInterface {
  id: any;
  title: string;
  date: string;
  added_by_name: string;
  thumbnail: string;
  description: string;
  visibility: EventVisibilityEnum;
  target: EventTargetEnum;
  year_id: string;
  grade_id: string;
  section_id: string;
  seen_by: string[];
}
