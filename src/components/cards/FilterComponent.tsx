import React, { useContext } from "react";

import { useSearchParams } from "react-router-dom";

import {
  decodeExamOptionsHandler,
  decodeExamTypeOptionsHandler,
  decodeGradeOptionsHandler,
  decodeInformationOptionsHandler,
  decodeQuestionCategoryOptionsHandler,
  decodeSectionOptionsHandler,
  decodeSubjectOptionsHandler,
  decodeYearOptionsHandler,
  getEventTargetOptionHandler,
  getEventTypeOptionHandler,
  getNoticeTypeOptionHandler,
  getQuestionTypeOptionHandler,
  getWeekendOptionHandler,
} from "utils";
import { InformationEnum, QueryStringEnum, SectionInterface } from "interfaces";
import { OptionContext } from "context";
import { Form, Formik } from "formik";
import { useOptionHook, usePageQueryHook } from "hooks";

import { MySearchInput, MySelectField } from "components";
import { AD_BSForm } from "contents";
interface PropsInterface {
  haveGradeFilter?: boolean;
  haveSectionFilter?: boolean;
  haveYearFilter?: boolean;
  haveStaffType?: boolean;
  havePosition?: boolean;
  haveSubjectFilter?: boolean;
  haveDateFilter?: boolean;
  haveExamFilter?: boolean;
  haveSearch?: boolean;
  haveEventType?: boolean;
  haveEventTarget?: boolean;
  haveNoticeType?: boolean;
  haveQuestionType?: boolean;
  haveQuestionCategory?: boolean;
  haveExamType?: boolean;
}
function FilterComponent({
  haveSectionFilter,
  haveYearFilter,
  haveGradeFilter,
  haveStaffType,
  havePosition,
  haveSubjectFilter,
  haveDateFilter,
  haveSearch,
  haveExamFilter,
  haveEventTarget,
  haveEventType,
  haveNoticeType,
  haveQuestionCategory,
  haveQuestionType,
  haveExamType,
}: PropsInterface) {
  const {
    options: {
      yearOptions,
      gradeOptions,
      subjectOptions,
      examOptions,
      examTypeOptions,
      questionCategoryOptions,
    },
  } = useContext(OptionContext);
  const { getInformationOptionHandler } = useOptionHook();
  const [query, setQuery] = useSearchParams();
  const {
    grade_id,
    year_id,
    section_id,
    staff_type_id,
    position_id,
    subject_id,
    date,
    exam_id,
    question_type,
    question_category,
    notice_type,
    search,
    exam_type_id,
    event_type,
    event_target,
  } = usePageQueryHook();
  const eventTargetOptions = getEventTargetOptionHandler();
  const eventTypeOptions = getEventTypeOptionHandler();
  const noticeTypeOptions = getNoticeTypeOptionHandler();
  // const questionTypeOptions = getWeekendOptionHandler();
  const questionTypeOptions = getQuestionTypeOptionHandler();

  const staffTypeOptions = getInformationOptionHandler(
    InformationEnum["STAFF-TYPE"],
  );
  const positionOptions = getInformationOptionHandler(
    InformationEnum["POSITION"],
  );
  let sectionOptions = (): SectionInterface[] => {
    if (grade_id) {
      const sections = gradeOptions?.find((e) => e?.id === grade_id)?.sections;
      return sections;
    }
    return [];
  };

  const onSubmit = (values) => {
    haveGradeFilter && query.set(QueryStringEnum.GRADE_ID, values?.grade || "");
    haveYearFilter && query.set(QueryStringEnum.YEAR_ID, values?.year || "");
    haveSectionFilter &&
      query.set(QueryStringEnum.SECTION_ID, values?.section || "");
    haveStaffType &&
      query.set(QueryStringEnum.STAFF_TYPE_ID, values?.staffType || "");
    havePosition &&
      query.set(QueryStringEnum.POSITION_ID, values?.position || "");
    haveDateFilter && query.set(QueryStringEnum.DATE, values?.date || "");
    haveSubjectFilter &&
      query.set(QueryStringEnum.SUBJECT_ID, values?.subject || "");
    haveExamFilter && query.set(QueryStringEnum.EXAM, values?.exam_id || "");
    haveEventTarget &&
      query.set(QueryStringEnum.EVENT_TARGET, values?.event_target || "");
    haveEventType &&
      query.set(QueryStringEnum.EVENT_TYPE, values?.event_type || "");
    haveNoticeType &&
      query.set(QueryStringEnum.NOTICE_TYPE, values?.notice_type || "");
    haveQuestionType &&
      query.set(QueryStringEnum.QUESTION_TYPE, values?.question_type || "");
    haveExamType &&
      query.set(QueryStringEnum.EXAM_TYPE, values?.exam_type_id || "");
    haveQuestionCategory &&
      query.set(
        QueryStringEnum.QUESTION_CATEGORY,
        values?.question_category || "",
      );
    setQuery(query);
  };

  return (
    <div>
      <Formik
        initialValues={{
          year: year_id,
          grade: grade_id,
          section: section_id,
          staffType: staff_type_id,
          position: position_id,
          subject: subject_id,
          exam_id: exam_id,
          date: date,
          event_type,
          notice_type,
          question_type,
          question_category,
          event_target,
          exam_type_id,
        }}
        onSubmit={onSubmit}
      >
        {({ handleSubmit, setFieldValue, values }) => {
          return (
            <Form className={"flex items-start gap-2"}>
              <>
                {haveYearFilter && (
                  <MySelectField
                    customStyle={{
                      width: "190px",
                    }}
                    option={{
                      selectOptions: decodeYearOptionsHandler(yearOptions),
                      defaultLabel: "Select Year",
                      callbackHandler(value) {
                        handleSubmit();
                      },
                    }}
                    name={"year"}
                  />
                )}
                {haveGradeFilter && (
                  <MySelectField
                    customStyle={{
                      width: "190px",
                    }}
                    option={{
                      selectOptions: decodeGradeOptionsHandler(gradeOptions),
                      defaultLabel: "Select Grade",
                      callbackHandler(value) {
                        setFieldValue("section", "");
                        handleSubmit();
                      },
                    }}
                    name={"grade"}
                  />
                )}{" "}
                {haveSectionFilter && (
                  <MySelectField
                    customStyle={{
                      width: "190px",
                    }}
                    disabled={!values?.grade}
                    option={{
                      selectOptions:
                        decodeSectionOptionsHandler(sectionOptions()),
                      defaultLabel: "Select Section",
                      callbackHandler(value) {
                        handleSubmit();
                      },
                    }}
                    name={"section"}
                  />
                )}
                {haveExamFilter && (
                  <MySelectField
                    customStyle={{
                      width: "190px",
                    }}
                    option={{
                      selectOptions: decodeExamOptionsHandler(examOptions),
                      defaultLabel: "Select Exam",
                      callbackHandler(value) {
                        handleSubmit();
                      },
                    }}
                    name={"exam_id"}
                  />
                )}
                {haveExamType && (
                  <MySelectField
                    customStyle={{
                      width: "190px",
                    }}
                    option={{
                      selectOptions:
                        decodeExamTypeOptionsHandler(examTypeOptions),
                      defaultLabel: "Select Type",
                      callbackHandler(value) {
                        handleSubmit();
                      },
                    }}
                    name={"exam_type_id"}
                  />
                )}
                {haveSubjectFilter && (
                  <MySelectField
                    customStyle={{
                      width: "190px",
                    }}
                    option={{
                      selectOptions:
                        decodeSubjectOptionsHandler(subjectOptions),
                      defaultLabel: "Select Subject",
                      callbackHandler(value) {
                        handleSubmit();
                      },
                    }}
                    name={"subject"}
                  />
                )}
                {haveQuestionCategory && (
                  <MySelectField
                    customStyle={{
                      width: "190px",
                    }}
                    option={{
                      selectOptions: decodeQuestionCategoryOptionsHandler(
                        questionCategoryOptions,
                      ),
                      defaultLabel: "Select Category",
                      callbackHandler(value) {
                        handleSubmit();
                      },
                    }}
                    name={"question_category"}
                  />
                )}{" "}
                {haveQuestionType && (
                  <MySelectField
                    customStyle={{
                      width: "190px",
                    }}
                    option={{
                      selectOptions: questionTypeOptions,
                      defaultLabel: "Select Type",
                      callbackHandler(value) {
                        handleSubmit();
                      },
                    }}
                    name={"question_type"}
                  />
                )}
                {haveStaffType && (
                  <MySelectField
                    customStyle={{
                      width: "190px",
                    }}
                    option={{
                      selectOptions:
                        decodeInformationOptionsHandler(staffTypeOptions),
                      defaultLabel: "Select Staff Type",
                      callbackHandler(value) {
                        handleSubmit();
                      },
                    }}
                    name={"staffType"}
                  />
                )}{" "}
                {havePosition && (
                  <MySelectField
                    customStyle={{
                      width: "190px",
                    }}
                    option={{
                      selectOptions:
                        decodeInformationOptionsHandler(positionOptions),
                      defaultLabel: "Select Position",
                      callbackHandler(value) {
                        handleSubmit();
                      },
                    }}
                    name={"position"}
                  />
                )}{" "}
                {haveEventType && (
                  <MySelectField
                    customStyle={{
                      width: "190px",
                    }}
                    option={{
                      selectOptions: eventTypeOptions,
                      defaultLabel: "Select Type",
                      callbackHandler(value) {
                        handleSubmit();
                      },
                    }}
                    name={"event_type"}
                  />
                )}
                {haveNoticeType && (
                  <MySelectField
                    customStyle={{
                      width: "190px",
                    }}
                    option={{
                      selectOptions: noticeTypeOptions,
                      defaultLabel: "Select Type",
                      callbackHandler(value) {
                        handleSubmit();
                      },
                    }}
                    name={"notice_type"}
                  />
                )}
                {haveEventTarget && (
                  <MySelectField
                    customStyle={{
                      width: "190px",
                    }}
                    option={{
                      selectOptions: eventTargetOptions,
                      defaultLabel: "Select Target",
                      callbackHandler(value) {
                        handleSubmit();
                      },
                    }}
                    name={"event_target"}
                  />
                )}
                {haveDateFilter && (
                  <div className={"w-[300px]"}>
                    <AD_BSForm
                      changeCB={() => {
                        handleSubmit();
                      }}
                      name={"date"}
                    />
                  </div>
                )}
                {haveSearch && <MySearchInput />}
              </>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
}

export default FilterComponent;
