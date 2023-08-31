import {
  GradeInterface,
  SubjectInterface,
  YearInterface,
  YearTypeInterface,
  SectionInterface,
  HouseInterface,
  InformationInterface,
} from "interfaces";

export interface OptionContextInterface {
  options: {
    yearType: YearTypeInterface[];
    yearOptions: YearInterface[];
    subjectOptions: SubjectInterface[];
    gradeOptions: GradeInterface[];
    sectionOptions: SectionInterface[];
    houseOptions: HouseInterface[];
    informationOptions: InformationInterface[];
  };
  optionObjects: {
    gradeOptionsObject: {
      [gradeId: string]: GradeInterface;
    };
    sectionOptionsObject: {
      [gradeId: string]: SectionInterface;
    };
    houseOptionsObject: {
      [gradeId: string]: HouseInterface;
    };
  };
  handlers: {
    getYearTypeOptionsHandler();
    getYearOptionsHandler();
    getHouseOptionsHandler();
    getSubjectOptionsHandler();
    getGradeOptionsHandler();
    getSectionOptionsHandler();
    getInformationHandler();
  };
}
