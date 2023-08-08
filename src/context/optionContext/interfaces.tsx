import { YearTypeInterface } from "interfaces";

export interface OptionContextInterface {
  options: {
    yearType: YearTypeInterface[];
  };
  handlers: {
    getYearTypeOptionsHandler();
  };
}
