import {
  YearTypeInterface,
  SectionInterface,
  GradeInterface,
} from "interfaces";

export interface OptionContextInterface {
  options: {
    yearType: YearTypeInterface[];
    sections: SectionInterface[];
    grades: GradeInterface[];
  };
  handlers: {
    getYearTypeOptionsHandler();
    getSectionOptionsHandler();
    getGradeOptionsHandler();
  };
}
