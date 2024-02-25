import React, { useContext } from "react";
import * as yup from "yup";
import { useSearchParams } from "react-router-dom";

import {
  decodeExamOptionsHandler,
  decodeExamTypeOptionsHandler,
  decodeInformationOptionsHandler,
  decodeQuestionCategoryOptionsHandler,
  decodeSubjectOptionsHandler,
  getEventTargetOptionHandler,
  getEventTypeOptionHandler,
  getLeaveRequestTypeOptionHandler,
  getNoticeTypeOptionHandler,
  getQuestionTypeOptionHandler,
  GradeGroupFormik,
} from "utils";
import { Form, Formik } from "formik";
import { OptionContext } from "context";
import { AD_BSForm, GradeGroupForm } from "contents";
import { useOptionHook, usePageQueryHook } from "hooks";
import { MyButton, MySelectField, MyTextField } from "components";
import { IconTypeEnum, InformationEnum, QueryStringEnum } from "interfaces";

import { FilterComponentInterface } from "./interfaces";

function FilterComponent({
  inputFields: {
    haveExamFilter,
    havePositionFilter,
    haveQuestionCategoryFilter,
    haveDateFilter,
    haveEventTargetFilter,
    haveEventTypeFilter,
    haveExamTypeFilter,
    haveNoticeTypeFilter,
    haveQuestionTypeFilter,
    haveSubjectFilter,
    haveStaffTypeFilter,
    haveYearFilter,
    haveGradeGroupFilter,
    haveSearchFilter,
    hideSectionFilter,
    haveLeaveRequestFilter,
  },
  submitValidation,
  configuration,
}: FilterComponentInterface) {
  const {
    options: {
      subjectOptions,
      examOptions,
      examTypeOptions,
      questionCategoryOptions,
    },
  } = useContext(OptionContext);
  const isYearRequired = submitValidation?.isYearRequired;
  const isGradeRequired = submitValidation?.isGradeRequired;
  const isExamRequired = submitValidation?.isExamRequired;

  const { getInformationOptionHandler } = useOptionHook();
  const [query, setQuery] = useSearchParams();
  const {
    year_id,
    grade_id,
    section_id,
    level_id,
    stream_id,
    staff_type_id,
    position_id,
    subject_id,
    date,
    exam_id,
    question_type,
    question_category_id,
    notice_type_id,
    search,
    exam_type_id,
    event_type,
    event_target_id,
    leave_request,
  } = usePageQueryHook();
  const eventTargetOptions = getEventTargetOptionHandler();
  const eventTypeOptions = getEventTypeOptionHandler();
  const noticeTypeOptions = getNoticeTypeOptionHandler();
  const questionTypeOptions = getQuestionTypeOptionHandler();
  const leaveRequestTypeOptions = getLeaveRequestTypeOptionHandler();

  const staffTypeOptions = getInformationOptionHandler(
    InformationEnum["STAFF-TYPE"]
  );
  const positionOptions = getInformationOptionHandler(
    InformationEnum["POSITION"]
  );

  const onSubmit = (values) => {
    if (typeof configuration?.onSubmitHandler === "function") {
      configuration.onSubmitHandler(values);
    }
    if (configuration?.hideSubmitValuesInQuery) return;
    haveYearFilter && query.set(QueryStringEnum.YEAR_ID, values?.year_id || "");
    if (haveGradeGroupFilter) {
      query.set(QueryStringEnum.GRADE_ID, values?.grade_id || "");
      values?.level_id &&
        query.set(QueryStringEnum.LEVEL_ID, values?.level_id || "");
      values?.stream_id &&
        query.set(QueryStringEnum.STREAM_ID, values?.stream_id || "");
      values?.section_id &&
        query.set(QueryStringEnum.SECTION_ID, values?.section_id || "");
    }
    haveStaffTypeFilter &&
      query.set(QueryStringEnum.STAFF_TYPE_ID, values?.staff_type_id || "");
    havePositionFilter &&
      query.set(QueryStringEnum.POSITION_ID, values?.position_id || "");
    haveDateFilter && query.set(QueryStringEnum.DATE, values?.date || "");
    haveSubjectFilter &&
      query.set(QueryStringEnum.SUBJECT_ID, values?.subject_id || "");
    haveExamFilter && query.set(QueryStringEnum.EXAM_ID, values?.exam_id || "");
    haveEventTargetFilter &&
      query.set(QueryStringEnum.EVENT_TARGET_ID, values?.event_target_id || "");
    haveEventTypeFilter &&
      query.set(QueryStringEnum.EVENT_TYPE, values?.event_type || "");
    haveQuestionCategoryFilter &&
      query.set(QueryStringEnum.NOTICE_TYPE_ID, values?.notice_type_id || "");
    haveQuestionTypeFilter &&
      query.set(QueryStringEnum.QUESTION_TYPE, values?.question_type || "");
    haveNoticeTypeFilter &&
      query.set(QueryStringEnum.NOTICE_TYPE_ID, values?.notice_type_id || "");
    haveExamTypeFilter &&
      query.set(QueryStringEnum.EXAM_TYPE_ID, values?.exam_type_id || "");
    haveQuestionCategoryFilter &&
      query.set(
        QueryStringEnum.QUESTION_CATEGORY_ID,
        values?.question_category_id || ""
      );
    haveSearchFilter && query.set(QueryStringEnum.SEARCH, values?.search || "");
    haveLeaveRequestFilter &&
      query.set(
        QueryStringEnum.LEAVE_REQUEST,
        values?.[QueryStringEnum.LEAVE_REQUEST] || ""
      );
    setQuery(query);
  };
  const validationSchema = yup
    .object()
    .shape({
      ...(haveGradeGroupFilter && isGradeRequired
        ? { grade_id: yup?.string().required("Grade is required") }
        : {}),
      ...(haveYearFilter && isYearRequired
        ? { year_id: yup?.string().required("Year is required") }
        : {}),
      ...(haveExamFilter && isExamRequired
        ? { exam_id: yup?.string().required("Exam is required") }
        : {}),
    })
    .concat(GradeGroupFormik.validationSchema);

  return (
    <Formik
      validationSchema={validationSchema}
      initialValues={{
        year_id: year_id || "",
        grade_id: grade_id || "",
        section_id: section_id || "",
        level_id: level_id || "",
        stream_id: stream_id || "",
        staff_type_id: staff_type_id || "",
        position_id: position_id || "",
        subject_id: subject_id || "",
        date: date || "",
        exam_id: exam_id || "",
        question_type: question_type || "",
        question_category_id: question_category_id || "",
        notice_type_id: notice_type_id || "",
        search: search || "",
        exam_type_id: exam_type_id || "",
        event_type: event_type || "",
        event_target_id: event_target_id || "",
        leave_request: leave_request || "",
      }}
      onSubmit={onSubmit}
    >
      {() => {
        return (
          <Form className={"flex items-start gap-2"}>
            <div
              className={`w-full flex ${
                configuration?.showInLineFilterButton
                  ? "flex-row justify-between"
                  : "flex-col"
              } gap-2`}
            >
              <div
                className={`w-full grid items-start grid-cols-${
                  configuration?.inputNumberColumns || 3
                } gap-2`}
              >
                <GradeGroupForm
                  year={{
                    hide: !haveYearFilter,
                    isNotRequired: !isYearRequired,
                  }}
                  grade={{
                    hide: !haveGradeGroupFilter,
                    isNotRequired: !isGradeRequired,
                  }}
                  section={{
                    hide: hideSectionFilter || !haveGradeGroupFilter,
                  }}
                  level={{
                    hide: !haveGradeGroupFilter,
                  }}
                  stream={{
                    hide: !haveGradeGroupFilter,
                  }}
                  inputSize={"sm"}
                  showLabel={true}
                />
                {haveExamFilter && (
                  <MySelectField
                    inputSize={"sm"}
                    option={{
                      selectOptions: decodeExamOptionsHandler(examOptions),
                      defaultLabel: "Select Exam",
                    }}
                    label={"Exam"}
                    isRequired={isExamRequired}
                    name={QueryStringEnum.EXAM_ID}
                  />
                )}
                {haveExamTypeFilter && (
                  <MySelectField
                    inputSize={"sm"}
                    label={"Exam Type"}
                    option={{
                      selectOptions:
                        decodeExamTypeOptionsHandler(examTypeOptions),
                      defaultLabel: "Select Type",
                    }}
                    name={QueryStringEnum.EXAM_TYPE_ID}
                  />
                )}
                {haveSubjectFilter && (
                  <MySelectField
                    inputSize={"sm"}
                    option={{
                      selectOptions:
                        decodeSubjectOptionsHandler(subjectOptions),
                      defaultLabel: "Select Subject",
                    }}
                    name={QueryStringEnum.SUBJECT_ID}
                    label={"Subject"}
                  />
                )}
                {haveQuestionCategoryFilter && (
                  <MySelectField
                    inputSize={"sm"}
                    option={{
                      selectOptions: decodeQuestionCategoryOptionsHandler(
                        questionCategoryOptions
                      ),
                      defaultLabel: "Select Category",
                    }}
                    label={"Question Category"}
                    name={QueryStringEnum.QUESTION_CATEGORY_ID}
                  />
                )}{" "}
                {haveQuestionTypeFilter && (
                  <MySelectField
                    inputSize={"sm"}
                    option={{
                      selectOptions: questionTypeOptions,
                      defaultLabel: "Select Type",
                    }}
                    label={"Question Type"}
                    name={QueryStringEnum.QUESTION_TYPE}
                  />
                )}
                {haveStaffTypeFilter && (
                  <MySelectField
                    inputSize={"sm"}
                    option={{
                      selectOptions:
                        decodeInformationOptionsHandler(staffTypeOptions),
                      defaultLabel: "Select Staff Type",
                    }}
                    label={"Staff Type"}
                    name={QueryStringEnum.STAFF_TYPE_ID}
                  />
                )}{" "}
                {havePositionFilter && (
                  <MySelectField
                    inputSize={"sm"}
                    option={{
                      selectOptions:
                        decodeInformationOptionsHandler(positionOptions),
                      defaultLabel: "Select Position",
                    }}
                    label={"Position"}
                    name={QueryStringEnum.POSITION_ID}
                  />
                )}{" "}
                {haveEventTypeFilter && (
                  <MySelectField
                    inputSize={"sm"}
                    option={{
                      selectOptions: eventTypeOptions,
                      defaultLabel: "Select Event Type",
                    }}
                    label={"Event Type"}
                    name={QueryStringEnum.EVENT_TYPE}
                  />
                )}
                {haveNoticeTypeFilter && (
                  <MySelectField
                    inputSize={"sm"}
                    option={{
                      selectOptions: noticeTypeOptions,
                      defaultLabel: "Select Notice Type",
                    }}
                    label={"Notice Type"}
                    name={QueryStringEnum.NOTICE_TYPE_ID}
                  />
                )}
                {haveEventTargetFilter && (
                  <MySelectField
                    inputSize={"sm"}
                    option={{
                      selectOptions: eventTargetOptions,
                      defaultLabel: "Select Event Target",
                    }}
                    label={"Event Target"}
                    name={QueryStringEnum.EVENT_TARGET_ID}
                  />
                )}
                {haveLeaveRequestFilter && (
                  <MySelectField
                    inputSize={"sm"}
                    option={{
                      selectOptions: leaveRequestTypeOptions,
                      defaultLabel: "Select Leave Request",
                    }}
                    label={"Status"}
                    name={QueryStringEnum.LEAVE_REQUEST}
                  />
                )}
                {haveDateFilter && (
                  <AD_BSForm
                    label={"Date"}
                    inputSize={"sm"}
                    name={QueryStringEnum.DATE}
                  />
                )}
                {haveSearchFilter && (
                  <MyTextField
                    placeholder={"Search"}
                    inputSize={"sm"}
                    name={QueryStringEnum.SEARCH}
                    label={"Search"}
                  />
                )}
              </div>
              <div
                className={`flex items-end ${
                  !configuration?.showInLineFilterButton &&
                  "justify-end border-t-[1px] mt-2 pt-2"
                } gap-2`}
              >
                <MyButton
                  type={"submit"}
                  isOutline
                  name={"Filter"}
                  iconType={IconTypeEnum.FILTER}
                  size={"sm"}
                />
                {configuration?.filterRightChildren}
              </div>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
}

export default FilterComponent;
