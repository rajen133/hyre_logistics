import { GradeGroupFormFieldInterface } from "interfaces";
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
  GOOD = "good",
  READABLE = "readable",
  NEED_TO_DISCARD = "need to recycle",
  RECYCLED = "recycled",
}
export enum BookStatusEnum {
  AVAILABLE = "available",
  TAKEN = "taken",
  RESERVED = "reserved",
}
export enum BookTypeEnum {
  ISSUE = "issue",
  RETURN = "return",
  RESERVE = "reserve",
}
interface BookReserveReturnInterface {
  expired_on: string;
  returned_on?: string;
  issued_on?: string;
  fine: number;
  image?: string; // user image
  user_id?: string;
  user_name?: string;

  // just for book report
  issued_to?: string;
  reserved_on?: string;
  reserved_till?: string;
}
export interface BookInterface
  extends GradeGroupFormFieldInterface,
    Partial<BookReserveReturnInterface> {
  id: string;
  name: string;
  condition: BookConditionEnum;
  quantity: number;
  rack_id: string;
  room_id: string;
  isbn_no: string;
  author?: string;
  group?: string;
  published_year?: string;
  edition?: string;
  publisher?: string;
  code?: string;
  status?: BookStatusEnum;
  borrower?: BookReserveReturnInterface;
  reservation?: BookReserveReturnInterface;
}
export interface LibrarySettingInterface {
  default_validity_day: number;
  base_fine_student: number;
  per_day_fine_student: number;
  base_fine_staff: number;
  per_day_fine_staff: number;
}
