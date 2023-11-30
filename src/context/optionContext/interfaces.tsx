import {
  GradeInterface,
  SubjectInterface,
  YearInterface,
  YearTypeInterface,
  SectionInterface,
  HouseInterface,
  InformationInterface,
  BankInterface,
  ExamTypesInterface,
  ExamInterface,
  QuestionCategoryInterface,
} from "interfaces";

export interface OptionContextInterface {
  options: {
    yearType: YearTypeInterface[];
    yearOptions: YearInterface[];
    subjectOptions: SubjectInterface[];
    gradeOptions: GradeInterface[];
    sectionOptions: SectionInterface[];
    houseOptions: HouseInterface[];
    bankOptions: BankInterface[];
    informationOptions: InformationInterface[];
    examTypeOptions: ExamTypesInterface[];
    examOptions: ExamInterface[];
    questionCategoryOptions: QuestionCategoryInterface[];
  };
  optionObjects: {
    informationOptionsObject: {
      [informationID: string]: InformationInterface;
    };
    questionCategoryOptionsObject: {
      [questionCategoryID: string]: QuestionCategoryInterface;
    };
    examOptionsObject: {
      [examID: string]: ExamInterface;
    };
    gradeOptionsObject: {
      [gradeId: string]: GradeInterface;
    };
    sectionOptionsObject: {
      [gradeId: string]: SectionInterface;
    };
    houseOptionsObject: {
      [gradeId: string]: HouseInterface;
    };
    yearOptionsObject: {
      [gradeId: string]: YearInterface;
    };
    bankOptionsObject: {
      [bankId: string]: BankInterface;
    };
    subjectOptionsObject: {
      [subjectID: string]: SubjectInterface;
    };
    examTypeOptionsObject: {
      [examTypeID: string]: ExamTypesInterface;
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
    getBankOptionsHandler();
    getExamTypeOptionsHandler();
    getExamOptionsHandler();
    getQuestionCategoryOptionsHandler();
  };
}
