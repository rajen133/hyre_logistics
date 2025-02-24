import {
  GradeInterface,
  SubjectInterface,
  YearInterface,
  SectionInterface,
  HouseInterface,
  InformationInterface,
  BankInterface,
  ExamTypesInterface,
  ExamInterface,
  QuestionCategoryInterface,
  StaffInterface,
  RoomInterface,
  RackInterface,
  BookInterface,
  UserLevelInterface,
  StreamInterface,
  LevelInterface,
  UserInterface,
  SMSPackageInterface,
  FeeCategoryInterface,
  SalaryTopicInterface,
  InventoryProductInterface,
  InventoryVendorInterface,
  StudentInterface,
  DistrictInterface,
  ProvinceInterface,
  LocalLevelInterface,
  FiscalYearInterface,
  SchoolInterface,
  GradeRoutineInterface,
} from "interfaces";

export interface OptionContextInterface {
  options: {
    inventoryProductOptions: InventoryProductInterface[];
    gradeRoutineOptions: GradeRoutineInterface[];
    inventoryVendorOptions: InventoryVendorInterface[];
    yearOptions: YearInterface[];
    subjectOptions: SubjectInterface[];
    gradeOptions: GradeInterface[];
    sectionOptions: SectionInterface[];
    houseOptions: HouseInterface[];
    bankOptions: BankInterface[];
    staffOptions: StaffInterface[];
    informationOptions: InformationInterface[];
    examTypeOptions: ExamTypesInterface[];
    schoolOptions: SchoolInterface[];
    examOptions: ExamInterface[];
    questionCategoryOptions: QuestionCategoryInterface[];
    roomOptions: RoomInterface[];
    rackOptions: RackInterface[];
    bookOptions: BookInterface[];
    userLevels: UserLevelInterface[];
    streamOptions: StreamInterface[];
    gradeLevelOptions: LevelInterface[];
    usersOptions: UserInterface[];
    smsPackageOptions: SMSPackageInterface[];
    feeCategoryOptions: FeeCategoryInterface[];
    salaryTopicOptions: SalaryTopicInterface[];
    districtOptions: DistrictInterface[];
    provinceOptions: ProvinceInterface[];
    localLevelOptions: LocalLevelInterface[];
    fiscalYearOptions: FiscalYearInterface[];
  };
  optionObjects: {
    provinceOptionsObject: {
      [id: string]: ProvinceInterface;
    };
    schoolOptionsObject: {
      [id: string]: SchoolInterface;
    };
    fiscalYearOptionsObject: {
      [id: string]: FiscalYearInterface;
    };
    localLevelOptionsObject: {
      [id: string]: LocalLevelInterface;
    };
    districtOptionsObject: {
      [id: string]: DistrictInterface;
    };
    inventoryProductOptionsObject: {
      [id: string]: InventoryProductInterface;
    };
    studentOptionsObject: {
      [id: string]: StudentInterface;
    };
    inventoryVendorOptionsObject: {
      [id: string]: InventoryVendorInterface;
    };
    feeCategoryOptionsObject: {
      [fee_id: string]: FeeCategoryInterface;
    };
    salaryTopicOptionsObject: {
      [salary_topic: string]: SalaryTopicInterface;
    };
    staffOptionsObject: {
      [staffID: string]: StaffInterface;
    };
    usersOptionsObject: {
      [userID: string]: UserInterface;
    };
    usersEntityIdOptionsObject: {
      [entityId: string]: UserInterface;
    };
    usersDetailsObject: {
      [userID: string]: UserInterface;
    };
    streamOptionsObject: {
      [streamID: string]: StreamInterface;
    };
    gradeLevelOptionsObject: {
      [levelID: string]: LevelInterface;
    };
    userLevelOptionsObject: {
      [userLevelID: string]: UserLevelInterface;
    };
    roomOptionsObject: {
      [roomId: string]: RoomInterface;
    };
    bookOptionsObject: {
      [roomId: string]: BookInterface;
    };
    rackOptionsObject: {
      [rackId: string]: RackInterface;
    };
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
    getFeeCategoryOptionsHandler(): any;
    getStudentDetailsHandler(props: {
      students?: StudentInterface[];
      id?: string;
    }): any;
    getLocalLevelOptionsHandler(): any;
    getGradeRoutineOptionsHandler(): Promise<any>;
    getSchoolOptionsHandler(): any;
    getFiscalYearOptionsHandler(): any;
    getDistrictOptionsHandler(): any;
    getProvinceOptionsHandler(): any;
    getSMSPackageOptionsHandler(): any;
    getRoomOptionsHandler(): any;
    getGradeLevelOptionsHandler(): any;
    getStreamOptionsHandler(): any;
    getBookOptionsHandler(): any;
    getRackOptionsHandler(): any;
    getStaffOptionsHandler(): any;
    getYearOptionsHandler(): any;
    getHouseOptionsHandler(): any;
    getSubjectOptionsHandler(): any;
    getGradeOptionsHandler(): any;
    getSectionOptionsHandler(): any;
    getInformationHandler(): any;
    getBankOptionsHandler(): any;
    getExamTypeOptionsHandler(): any;
    getExamOptionsHandler(): any;
    getQuestionCategoryOptionsHandler(): any;
    getUserLevelOptionHandler(): any;
    getUserOptionHandler(): any;
    getInventoryProductOptionHandler(): any;
    getInventoryVendorOptionHandler(): any;
    getUserDetailsHandler(id: string): any;
    getSalaryTopicHandler(): any;
  };
}
