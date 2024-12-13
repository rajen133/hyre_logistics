export interface DashboardAttendanceInterface {
  date: Date;
  absent: number;
  present: number;
}

export interface GradeGroupFieldInterface {
  year_id: string;
  grade_id: string;
  section_id?: string;
  stream_id?: string;
  level_id?: string;
  // just to validate stream and level
  shouldHaveStreamID?: boolean;
  shouldHaveLevelID?: boolean;
  shouldHaveSectionID?: boolean;
}

export enum PusherEventEnum {
  NOTICE = "notice",
  NOTIFICATION = "notification",
}

export interface ProvinceInterface {
  id: string;
  code: string;
  name: string;
  name_in_nepali: string;
  added_by: string;
}
export interface DistrictInterface extends ProvinceInterface {
  province_id: string;
}

export interface LocalLevelInterface extends ProvinceInterface {
  budget_code: string;
  district_id: string;
}
