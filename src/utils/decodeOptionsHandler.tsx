import {
  AssignmentStatusEnum,
  BankInterface,
  BillSettingScopeEnum,
  BillSettingTypeEnum,
  BloodGroupTypeEnum,
  BookConditionEnum,
  BookInterface,
  CountryEnum,
  DistrictInterface,
  EventTypeEnum,
  EventVisibilityEnum,
  ExamInterface,
  ExamTypesInterface,
  FeeCategoryInterface,
  FiscalMonthEnum,
  FiscalYearInterface,
  GradeExamInterface,
  GradeInterface,
  GradeSubjectInterface,
  HealthStatusType,
  HouseInterface,
  InformationInterface,
  InventoryProductInterface,
  InventoryVendorInterface,
  LeaveRequestStatusEnum,
  LevelInterface,
  LocalLevelInterface,
  MaritalStatusEnum,
  PaymentMethodEnum,
  ProvinceInterface,
  QuestionCategoryInterface,
  QuestionTypeEnum,
  RackInterface,
  RoomInterface,
  SalaryTopicInterface,
  SchoolInterface,
  SectionInterface,
  SelectOptionInterface,
  SMSPackageInterface,
  StaffInterface,
  StreamInterface,
  SubjectInterface,
  TargetEnum,
  UserInterface,
  UserLevelInterface,
  WeekDayEnum,
  WeekEnum,
  YearInterface,
  YearTypeEnum,
} from "interfaces";
import { getFullNameHandler } from "./utilsHandler";

export const decodeStaffOptionsHandler = (
  data: StaffInterface[],
): SelectOptionInterface[] => {
  return data?.map((e) => {
    return {
      label: getFullNameHandler(e),
      value: e?.id,
    };
  });
};
export const decodeBookOptionsHandler = (
  data: BookInterface[],
): SelectOptionInterface[] => {
  return data?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeUserOptionsHandler = (
  data: UserInterface[],
): SelectOptionInterface[] => {
  return data?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeSMSPackageOptionsHandler = (
  data: SMSPackageInterface[],
): SelectOptionInterface[] => {
  return data?.map((e) => {
    return {
      label: e?.package_name,
      value: e?.package_code,
    };
  });
};
export const decodeYearOptionsHandler = (
  data: YearInterface[],
): SelectOptionInterface[] => {
  data = data?.filter((e) => e?.year_type === YearTypeEnum.ACADEMIC);
  return data?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeFiscalYearOptionsHandler = (
  data: FiscalYearInterface[],
  country: CountryEnum = CountryEnum.NEPAL,
  selectionField: "name" | "id" = "id",
): SelectOptionInterface[] => {
  data = data?.filter((e) => e?.country === country);
  return data?.map((e) => {
    return {
      label: e?.name,
      value: selectionField == "id" ? e?.id : e?.name,
    };
  });
};
export const decodeExamOptionsHandler = (
  data: ExamInterface[],
): SelectOptionInterface[] => {
  return data?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeFeeCategoryOptionsHandler = (
  data: FeeCategoryInterface[],
): SelectOptionInterface[] => {
  return data?.map((e) => {
    return {
      label: e?.title,
      value: e?.id,
    };
  });
};
export const decodeGradeExamOptionsHandler = (
  data: GradeExamInterface[],
  examOptionObject: { [exam_id: string]: ExamInterface },
  selectExamID: boolean = true,
): SelectOptionInterface[] => {
  return data?.map((e) => {
    return {
      label: examOptionObject?.[e?.exam_id]?.name || "Unknown",
      value: selectExamID ? e?.exam_id : e?.id,
    };
  });
};

export const decodeGradeOptionsHandler = (
  grades: GradeInterface[],
): SelectOptionInterface[] => {
  return grades?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeBankOptionsHandler = (
  banks: BankInterface[],
): SelectOptionInterface[] => {
  return banks?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeExamTypeOptionsHandler = (
  examTypes: ExamTypesInterface[],
): SelectOptionInterface[] => {
  return examTypes?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};

export const decodeSubjectOptionsHandler = (
  subjects: SubjectInterface[],
): SelectOptionInterface[] => {
  return subjects
    ?.sort((a, b) => a?.priority - b?.priority)
    .map((e) => {
      return {
        label: e?.name,
        value: e?.id,
      };
    });
};
export const decodeGradeSubjectOptionsHandler = (
  subjects: GradeSubjectInterface[],
  subjectOptions: { [id: string]: SubjectInterface },
): SelectOptionInterface[] => {
  return subjects
    ?.sort((a, b) => a?.priority - b?.priority)
    ?.map((e) => {
      return {
        label: subjectOptions[e?.subject_id]?.name,
        value: e?.subject_id,
      };
    });
};
export const decodeSectionOptionsHandler = (
  subjects: SectionInterface[],
): SelectOptionInterface[] => {
  return subjects?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeQuestionCategoryOptionsHandler = (
  questionsCategory: QuestionCategoryInterface[],
): SelectOptionInterface[] => {
  return questionsCategory?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeHouseOptionsHandler = (
  subjects: HouseInterface[],
): SelectOptionInterface[] => {
  return subjects?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};

export const getBloodGroupOptionsHandler = (): SelectOptionInterface[] => {
  return Object.keys(BloodGroupTypeEnum).map((e) => {
    return {
      label: BloodGroupTypeEnum[e],
      value: BloodGroupTypeEnum[e],
    };
  });
};
export const getHealthStatusOptionsHandler = (): SelectOptionInterface[] => {
  return [
    {
      label: "Healthy",
      value: HealthStatusType.Healthy,
    },
    {
      label: "Mild Disease",
      value: HealthStatusType["Mild Disease"],
    },
    {
      label: "Complicated Disease",
      value: HealthStatusType["Complicated Disease"],
    },
  ];
};

export const decodeInformationOptionsHandler = (
  options: InformationInterface[],
  valueOf?: "id" | "category",
): SelectOptionInterface[] => {
  return options?.map((e) => {
    return {
      label: e?.sub_category,
      value: valueOf === "category" ? e?.sub_category : e?.id,
    };
  });
};
export const decodeRoomOptionsHandler = (
  options: RoomInterface[],
): SelectOptionInterface[] => {
  return options?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeSalaryTopicOptionsHandler = (
  options: SalaryTopicInterface[],
): SelectOptionInterface[] => {
  return options?.map((e) => {
    return {
      label: e?.topic,
      value: e?.id,
    };
  });
};
export const decodeUserLevelOptionsHandler = (
  options: UserLevelInterface[],
): SelectOptionInterface[] => {
  return options
    ?.sort((a, b) => a?.priority - b?.priority)
    ?.map((e) => {
      return {
        label: e?.level,
        value: e?.id,
      };
    });
};
export const decodeRackOptionsHandler = (
  options: RackInterface[],
): SelectOptionInterface[] => {
  return options?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeStreamOptionsHandler = (
  options: StreamInterface[],
): SelectOptionInterface[] => {
  return options?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeSchoolOptionsHandler = (
  options: SchoolInterface[],
): SelectOptionInterface[] => {
  return options?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeLocalLevelOptionsHandler = (
  options: LocalLevelInterface[],
): SelectOptionInterface[] => {
  return options?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeProvinceOptionsHandler = (
  options: ProvinceInterface[],
): SelectOptionInterface[] => {
  return options?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeDistrictOptionsHandler = (
  options: DistrictInterface[],
): SelectOptionInterface[] => {
  return options?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeGradeLevelOptionsHandler = (
  options: LevelInterface[],
): SelectOptionInterface[] => {
  return options?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeInventoryProductOptionsHandler = (
  options: InventoryProductInterface[],
): SelectOptionInterface[] => {
  return options?.map((e) => {
    return {
      label: `${e?.name} (${e?.sku})`,
      value: e?.id,
    };
  });
};
export const decodeInventoryVendorOptionsHandler = (
  options: InventoryVendorInterface[],
): SelectOptionInterface[] => {
  return options?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const getEventTargetOptionHandler = (): SelectOptionInterface[] => {
  return [
    {
      label: "All",
      value: TargetEnum.ALL,
    },
    {
      label: "Students",
      value: TargetEnum.STUDENTS,
    },
    {
      label: "Teachers",
      value: TargetEnum.TEACHERS,
    },
    {
      label: "Other Staffs",
      value: TargetEnum.OTHER_STAFFS,
    },
    {
      label: "All Staffs",
      value: TargetEnum.ALL_STAFFS,
    },
    {
      label: "Parents",
      value: TargetEnum.PARENTS,
    },
    {
      label: "Student and Teacher",
      value: TargetEnum.STUDENT_TEACHER,
    },
    {
      label: "Others",
      value: TargetEnum.OTHERS,
    },
  ];
};
export const getEventTypeOptionHandler = (): SelectOptionInterface[] => {
  return [
    {
      label: "Event",
      value: EventTypeEnum.EVENTS,
    },
    {
      label: "Holiday",
      value: EventTypeEnum.HOLIDAY,
    },
  ];
};
export const getNoticeTypeOptionHandler = (): SelectOptionInterface[] => {
  return [
    {
      label: "Open",
      value: EventVisibilityEnum.OPEN,
    },
    {
      label: "Close",
      value: EventVisibilityEnum.CLOSE,
    },
  ];
};
export const getQuestionTypeOptionHandler = (): SelectOptionInterface[] => {
  return [
    {
      label: "Objective",
      value: QuestionTypeEnum.OBJECTIVE,
    },
    {
      label: "Subjective",
      value: QuestionTypeEnum.SUBJECTIVE,
    },
  ];
};
export const getLeaveRequestTypeOptionHandler = (): SelectOptionInterface[] => {
  return [
    {
      label: "Pending",
      value: String(LeaveRequestStatusEnum.PENDING),
    },
    {
      label: "Approved",
      value: LeaveRequestStatusEnum.APPROVED,
    },
    {
      label: "Declined",
      value: LeaveRequestStatusEnum.DECLINED,
    },
  ];
};
export const getBookConditionOptionHandler = (): SelectOptionInterface[] => {
  return [
    {
      label: "Good Condition",
      value: BookConditionEnum.GOOD,
    },
    {
      label: "Readable",
      value: BookConditionEnum.READABLE,
    },
    {
      label: "Need to discard",
      value: BookConditionEnum.NEED_TO_DISCARD,
    },
    {
      label: "Recycled",
      value: BookConditionEnum.RECYCLED,
    },
  ];
};
export const getPaymentMethodHandler = (): SelectOptionInterface[] => {
  return [
    {
      label: "Cash",
      value: PaymentMethodEnum.CASH,
    },
    {
      label: "Bank",
      value: PaymentMethodEnum.BANK,
    },
  ];
};
export const getBillSettingScopeHandler = (): SelectOptionInterface[] => {
  return [
    {
      label: "All",
      value: BillSettingScopeEnum.ALL,
    },
    {
      label: "Grade",
      value: BillSettingScopeEnum.GRADE,
    },
    {
      label: "Individual",
      value: BillSettingScopeEnum.INDIVIDUAL,
    },
  ];
};
export const getBillSettingTypeHandler = (): SelectOptionInterface[] => {
  return [
    {
      label: "Fine",
      value: BillSettingTypeEnum.FINE,
    },
  ];
};
export const getAssignmentOptionsHandler = (
  isForReview = false,
): SelectOptionInterface[] => {
  if (isForReview) {
    return [
      {
        label: "Done",
        value: AssignmentStatusEnum.DONE,
      },
      {
        label: "Redo",
        value: AssignmentStatusEnum.REDO,
      },
      {
        label: "Rejected",
        value: AssignmentStatusEnum.REJECTED,
      },
    ];
  }
  return [
    {
      label: "Submitted",
      value: AssignmentStatusEnum.SUBMITTED,
    },
    {
      label: "Redo",
      value: AssignmentStatusEnum.REDO,
    },
    {
      label: "Done",
      value: AssignmentStatusEnum.DONE,
    },
    {
      label: "Rejected",
      value: AssignmentStatusEnum.REJECTED,
    },
    {
      label: "Pending",
      value: AssignmentStatusEnum.PENDING,
    },
  ];
};
export const getWeekDayOptionHandler = (config?: {
  selectWeekDay?: boolean;
}): SelectOptionInterface[] => {
  const selectWeekDay = config?.selectWeekDay;
  return [
    {
      label: "Sunday",
      value: selectWeekDay ? WeekDayEnum.SUN : WeekEnum.SUN,
    },
    {
      label: "Monday",
      value: selectWeekDay ? WeekDayEnum.MON : WeekEnum.MON,
    },
    {
      label: "Tuesday",
      value: selectWeekDay ? WeekDayEnum.TUE : WeekEnum.TUE,
    },
    {
      label: "Wednesday",
      value: selectWeekDay ? WeekDayEnum.WED : WeekEnum.WED,
    },
    {
      label: "Thursday",
      value: selectWeekDay ? WeekDayEnum.THUR : WeekEnum.THUR,
    },
    {
      label: "Friday",
      value: selectWeekDay ? WeekDayEnum.FRI : WeekEnum.FRI,
    },
    {
      label: "Saturday",
      value: selectWeekDay ? WeekDayEnum.SAT : WeekEnum.SAT,
    },
  ];
};
export const getFiscalMonthOptionHandler = (): SelectOptionInterface[] => {
  return [
    { label: "Shrawan", value: FiscalMonthEnum.SHRAWAN },
    { label: "Bhadra", value: FiscalMonthEnum.BHADRA },
    { label: "Ashwin", value: FiscalMonthEnum.ASHWIN },
    { label: "Kartik", value: FiscalMonthEnum.KARTIK },
    { label: "Mangsir", value: FiscalMonthEnum.MANGSIR },
    { label: "Poush", value: FiscalMonthEnum.POUSH },
    { label: "Magh", value: FiscalMonthEnum.MAGH },
    { label: "Falgun", value: FiscalMonthEnum.FALGUN },
    { label: "Chaitra", value: FiscalMonthEnum.CHAITRA },
    { label: "Baishakh", value: FiscalMonthEnum.BAISHAKH },
    { label: "Jestha", value: FiscalMonthEnum.JESTHA },
    { label: "Ashad", value: FiscalMonthEnum.ASHAD },
  ];
};
export const getMaritalStatusHandler = (): SelectOptionInterface[] => {
  return [
    { label: "Married", value: MaritalStatusEnum.MARRIED },
    { label: "Single", value: MaritalStatusEnum.SINGLE },
  ];
};

export const DaysOfWeek = [
  WeekDayEnum.SUN,
  WeekDayEnum.MON,
  WeekDayEnum.TUE,
  WeekDayEnum.WED,
  WeekDayEnum.THUR,
  WeekDayEnum.FRI,
  WeekDayEnum.SAT,
];
