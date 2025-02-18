import { TargetEnum, EventVisibilityEnum } from "./event.interface";
import { GradeGroupFormFieldInterface } from "./utils.interface";

export interface NoticeInterface extends GradeGroupFormFieldInterface {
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

export interface SMSInterface extends GradeGroupFormFieldInterface {
  id: string;
  message: string;
  date: string;
  target: TargetEnum;
  delay: number;
  recipient?: string[];
  recipients?: string;
}

export interface SMSPackageInterface {
  package_name: string;
  package_code: string;
  sms_count: number;
  price: number;
}
