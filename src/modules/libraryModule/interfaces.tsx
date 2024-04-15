import { BookConditionEnum, BookTypeEnum } from "interfaces";

export interface CheckoutBookInterface {
  book_id: string;
  user_id: string;
  type: BookTypeEnum;
  reserved_on?: any;
  reserved_till?: any;
  returned_on?: any;
  issued_on?: any;
  expired_on?: any;
  condition?: BookConditionEnum;
}
