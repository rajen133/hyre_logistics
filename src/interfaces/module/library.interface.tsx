import { GradeGroupFieldInterface } from "./utils.interface";

export interface RoomInterface {
  id: string;
  name: string;
}

export interface RackInterface {
  id: string;
  name: string;
  room_id: string;
}
export enum BookConditionEnum {
  GOOD = 1,
  readable = 2,
  discarded = 3,
}
export interface BookInterface extends GradeGroupFieldInterface {
  id: string;
  name: string;
  condition: BookConditionEnum;
  quantity: number;
  rack_id: string;
  room_id: string;
  isbn_no: string;
  author?: string;
  published_year?: string;
  edition?: string;
  publisher?: string;
}
export interface LibrarySettingInterface {
  default_validity_day: number;
  base_fine_student: number;
  per_day_fine_student: number;
  base_fine_staff: number;
  per_day_fine_staff: number;
}
