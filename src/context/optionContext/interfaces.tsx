import {
  GradeInterface,
  SubjectInterface,
  YearInterface,
  YearTypeInterface,
  SectionInterface,

} from "interfaces";

export interface OptionContextInterface {
  options: {
    yearType: YearTypeInterface[];
    yearOptions: YearInterface[];
    subjectOptions: SubjectInterface[];
    gradeOptions: GradeInterface[];
    sections: SectionInterface[];
  };
  handlers: {
    getYearTypeOptionsHandler();
    getYearOptionsHandler();
    getSubjectOptionsHandler();
    getGradeOptionsHandler();
    getSectionOptionsHandler();
  };
}
