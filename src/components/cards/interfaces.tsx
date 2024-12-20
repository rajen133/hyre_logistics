import { IconTypeEnum, SelectOptionInterface, YearTypeEnum } from "interfaces";

export interface FilterComponentInterface {
  inputFields: {
    haveYearFilter?: boolean;
    haveGradeGroupFilter?: boolean;
    haveAttendanceSubjectFilter?: boolean;
    haveIdenticalLevelFilter?: boolean;
    haveIdenticalStreamFilter?: boolean;
    haveStaffTypeFilter?: boolean;
    havePositionFilter?: boolean;
    haveSubjectFilter?: boolean;
    haveDateFilter?: boolean;
    haveExamFilter?: boolean;
    haveSearchFilter?: boolean;
    haveEventTypeFilter?: boolean;
    haveEventTargetFilter?: boolean;
    haveNoticeTypeFilter?: boolean;
    haveQuestionTypeFilter?: boolean;
    haveQuestionCategoryFilter?: boolean;
    haveExamTypeFilter?: boolean;
    haveLeaveRequestFilter?: boolean;
    haveFromToDateFilter?: boolean;
    hideSectionFilter?: boolean;
    haveFiscalMonthFilter?: boolean;
    haveDateRangeFilter?: boolean;
    haveStaffFilter?: boolean;
    haveSchoolFilter?: boolean;
    yearType?: YearTypeEnum;
    fiscalYearSelectValue?: "name" | "id";
    customSelectFields?: {
      name: string;
      options: SelectOptionInterface[];
      label?: string;
      placeholder?: string;
      isCreatable?: boolean;
      isMultiple?: boolean;
      isRequired?: boolean;
      errorMessage?: string;
      defaultValue?: string;
      callbackHandler?(value: string): any;
    }[];
    customTextFields?: {
      name: string;
      label?: string;
      placeholder?: string;
      isRequired?: boolean;
      errorMessage?: string;
    }[];
  };
  custom_label?: {
    forDate?: string;
  };
  defaultValue?: {
    date?: string;
  };
  submitValidation?: {
    isYearRequired?: boolean;
    isStaffRequired?: boolean;
    isExamRequired?: boolean;
    isGradeRequired?: boolean;
    isDateRequired?: boolean;
    isSchoolRequired?: boolean;
    isFiscalMonthRequired?: boolean;
    isToFromRequired?: boolean;
    isDateRangeRequired?: boolean;
  };
  configuration: {
    inputNumberColumns?: number;
    showInLineFilterButton?: boolean;
    filterRightChildren?: any;
    filterLeftChildren?: any;
    filterBottomChildren?: any;
    onSubmitHandler?(query?: any): any;
    hideSubmitValuesInQuery?: boolean;
    filterButtonTitle?: string;
    filterButtonIcon?: IconTypeEnum;
    doSubmitOnChange?: boolean;
  };
}
