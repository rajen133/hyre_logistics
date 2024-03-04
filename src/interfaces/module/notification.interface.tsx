import { GradeGroupFieldInterface } from "interfaces";

export enum NotificationCategoryEnum {
  GENERAL = "general",
}
export interface NotificationInterface extends GradeGroupFieldInterface {
  id?: string;
  title: string;
  description: string;
  date: string;
  category: NotificationCategoryEnum;
  user_lists: string[];
}
