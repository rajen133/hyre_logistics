import {
  BankInterface,
  BloodGroupTypeEnum,
  DateTypeNum,
  EventTargetEnum,
  EventTypeEnum,
  EventVisibilityEnum,
  ExamInterface,
  ExamTypesInterface,
  GradeInterface,
  HealthStatusType,
  HouseInterface,
  InformationInterface,
  LanguageTypeNum,
  QuestionCategoryInterface,
  QuestionTypeEnum,
  RelationshipType,
  SectionInterface,
  SelectOptionInterface,
  SubjectInterface,
  YearInterface,
  YearTypeEnum,
  YearTypeInterface,
} from "../interfaces";

export const decodeYearTypeOptionsHandler = (
  data: YearTypeInterface[]
): SelectOptionInterface[] => {
  return data?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeYearOptionsHandler = (
  data: YearInterface[],
  yearType?: YearTypeEnum
): SelectOptionInterface[] => {
  if (yearType) {
    data = data?.filter((e) => e?.year_type?.code === yearType);
  }
  return data?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeExamOptionsHandler = (
  data: ExamInterface[]
): SelectOptionInterface[] => {
  return data?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};

export const decodeGradeOptionsHandler = (
  grades: GradeInterface[]
): SelectOptionInterface[] => {
  return grades?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeBankOptionsHandler = (
  banks: BankInterface[]
): SelectOptionInterface[] => {
  return banks?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeExamTypeOptionsHandler = (
  examTypes: ExamTypesInterface[]
): SelectOptionInterface[] => {
  return examTypes?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};

export const decodeSubjectOptionsHandler = (
  subjects: SubjectInterface[]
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
  subjects: SubjectInterface[],
  subjectOptions: { [id: string]: SubjectInterface }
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
  subjects: SectionInterface[]
): SelectOptionInterface[] => {
  return subjects?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeQuestionCategoryOptionsHandler = (
  questionsCategory: QuestionCategoryInterface[]
): SelectOptionInterface[] => {
  return questionsCategory?.map((e) => {
    return {
      label: e?.name,
      value: e?.id,
    };
  });
};
export const decodeHouseOptionsHandler = (
  subjects: HouseInterface[]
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
  valueOf?: "id" | "category"
): SelectOptionInterface[] => {
  return options?.map((e) => {
    return {
      label: e?.sub_category,
      value: valueOf === "category" ? e?.sub_category : e?.id,
    };
  });
};
export const getEventTargetOptionHandler = (): SelectOptionInterface[] => {
  return [
    {
      label: "All",
      value: EventTargetEnum.ALL,
    },
    {
      label: "Students",
      value: EventTargetEnum.STUDENTS,
    },
    {
      label: "Teachers",
      value: EventTargetEnum.TEACHERS,
    },
    {
      label: "Other Staffs",
      value: EventTargetEnum.OTHER_STAFFS,
    },
    {
      label: "All Staffs",
      value: EventTargetEnum.ALL_STAFFS,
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
export const getLanguageTypeOptionHandler = (): SelectOptionInterface[] => {
  return [
    {
      label: "English",
      value: LanguageTypeNum.ENGLISH,
    },
    {
      label: "Nepali",
      value: LanguageTypeNum.NEPALI,
    },
  ];
};
export const getDateTypeOptionHandler = (): SelectOptionInterface[] => {
  return [
    {
      label: "AD",
      value: DateTypeNum.ENGLISH,
    },
    {
      label: "BS",
      value: DateTypeNum.NEPALI,
    },
  ];
};
