import React from "react";

export interface FilterComponentInterface {
  inputFields: {
    haveYearFilter?: boolean;
    haveGradeGroupFilter?: boolean;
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
    hideSectionFilter?: boolean;
  };
  submitValidation?: {
    isYearRequired?: boolean;
    isExamRequired?: boolean;
    isGradeRequired?: boolean;
  };
  configuration: {
    inputNumberColumns?: number;
    showInLineFilterButton?: boolean;
    filterRightChildren?: any;
    filterLeftChildren?: any;
    onSubmitHandler?(query?: any);
    hideSubmitValuesInQuery?: boolean;
  };
}
