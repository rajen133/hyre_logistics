import { GradeGroupFieldInterface } from "interfaces";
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
  READABLE = 2,
  NEED_TO_DISCARD = 3,
}
export enum BookStatusEnum {
  AVAILABLE = 0,
  ISSUED = 1,
  RESERVED = 2,
}
export enum BookTypeEnum {
  ISSUE = 1,
  RETURN = 2,
  RESERVE = 3,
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
  extends GradeGroupFieldInterface,
    Partial<BookReserveReturnInterface> {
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
