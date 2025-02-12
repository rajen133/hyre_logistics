import React, { useContext, useEffect, useMemo } from "react";
import * as yup from "yup";
import { useSearchParams } from "react-router-dom";

import {
  decodeExamTypeOptionsHandler,
  decodeGradeLevelOptionsHandler,
  decodeInformationOptionsHandler,
  decodeQuestionCategoryOptionsHandler,
  decodeSchoolOptionsHandler,
  decodeStaffOptionsHandler,
  decodeStreamOptionsHandler,
  getEventTargetOptionHandler,
  getEventTypeOptionHandler,
  getFiscalMonthOptionHandler,
  getLeaveRequestTypeOptionHandler,
  getNoticeTypeOptionHandler,
  getQuestionTypeOptionHandler,
  GradeGroupFormik,
  validateDateHandler,
} from "utils";
import { Form, Formik, useFormikContext } from "formik";
import { AppContext, OptionContext } from "context";
import { AD_BSForm, GradeGroupForm, DateRangeFilterForm } from "contents";
import { useAuthorizationHook, useOptionHook, usePageQueryHook } from "hooks";
import { MyButton, MySelectField, MyTextField } from "components";
import {
  DateFilterTypeEnum,
  IconTypeEnum,
  InformationEnum,
  QueryStringEnum,
  RoleTypeEnum,
} from "interfaces";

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
    customSelectFields,
    haveFromToDateFilter,
    customTextFields,
    yearType,
    haveFiscalMonthFilter,
    haveIdenticalStreamFilter,
    haveIdenticalLevelFilter,
    haveAttendanceSubjectFilter,
    haveDateRangeFilter,
    haveStaffFilter,
    fiscalYearSelectValue,
    haveSchoolFilter,
  },
  submitValidation,
  custom_label,
  configuration,
  defaultValue,
}: FilterComponentInterface) {
  const {
    options: {
      gradeLevelOptions,
      streamOptions,
      examTypeOptions,
      questionCategoryOptions,
      staffOptions,
      schoolOptions,
    },
  } = useContext(OptionContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const isYearRequired = submitValidation?.isYearRequired;
  const isGradeRequired = submitValidation?.isGradeRequired;
  const isExamRequired = submitValidation?.isExamRequired;
  const isFiscalMonthRequired = submitValidation?.isFiscalMonthRequired;
  const isStaffRequired = submitValidation?.isStaffRequired;
  const isSchoolRequired = submitValidation?.isSchoolRequired;

  const { getInformationOptionHandler } = useOptionHook();
  const { checkRoleType } = useAuthorizationHook();
  const isStudentRole = checkRoleType(RoleTypeEnum.STUDENT);
  const isLocalLevelRole = checkRoleType(RoleTypeEnum.LOCAL_LEVEL);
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
    from,
    to,
    month,
    dateFilterType,
    staff_id,
  } = usePageQueryHook();
  const eventTargetOptions = getEventTargetOptionHandler();
  const eventTypeOptions = getEventTypeOptionHandler();
  const noticeTypeOptions = getNoticeTypeOptionHandler();
  const questionTypeOptions = getQuestionTypeOptionHandler();
  const leaveRequestTypeOptions = getLeaveRequestTypeOptionHandler();

  const staffTypeOptions = getInformationOptionHandler(
    InformationEnum["STAFF-TYPE"],
  );
  const positionOptions = getInformationOptionHandler(
    InformationEnum["POSITION"],
  );

  const onSubmit = (values: any) => {
    if (typeof configuration?.onSubmitHandler === "function") {
      configuration.onSubmitHandler(values);
    }
    if (configuration?.hideSubmitValuesInQuery) return;
    haveYearFilter && query.set(QueryStringEnum.YEAR_ID, values?.year_id || "");
    if (haveGradeGroupFilter && !isStudentRole) {
      query.set(QueryStringEnum.GRADE_ID, values?.grade_id || "");
      query.set(QueryStringEnum.LEVEL_ID, values?.level_id || "");
      query.set(QueryStringEnum.STREAM_ID, values?.stream_id || "");
      query.set(QueryStringEnum.SECTION_ID, values?.section_id || "");
    }
    haveIdenticalStreamFilter &&
      query.set(QueryStringEnum.STREAM_ID, values?.stream_id || "");
    haveDateRangeFilter &&
      query.set(
        QueryStringEnum.DATE_FILTER_TYPE,
        values?.[QueryStringEnum.DATE_FILTER_TYPE] || "",
      );
    haveIdenticalLevelFilter &&
      query.set(QueryStringEnum.LEVEL_ID, values?.level_id || "");
    haveStaffTypeFilter &&
      query.set(QueryStringEnum.STAFF_TYPE_ID, values?.staff_type_id || "");
    haveFiscalMonthFilter &&
      query.set(QueryStringEnum.MONTH, values?.month || "");
    haveSchoolFilter &&
      query.set(QueryStringEnum.SCHOOL, values?.[QueryStringEnum.SCHOOL] || "");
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
    haveStaffFilter &&
      query.set(QueryStringEnum.STAFF_ID, values?.staff_id || "");
    haveQuestionCategoryFilter &&
      query.set(
        QueryStringEnum.QUESTION_CATEGORY_ID,
        values?.question_category_id || "",
      );
    haveSearchFilter && query.set(QueryStringEnum.SEARCH, values?.search || "");
    haveLeaveRequestFilter &&
      query.set(
        QueryStringEnum.LEAVE_REQUEST,
        values?.[QueryStringEnum.LEAVE_REQUEST] || "",
      );
    haveFromToDateFilter &&
      query.set(QueryStringEnum.FROM, values?.[QueryStringEnum.FROM] || "");
    haveFromToDateFilter &&
      query.set(QueryStringEnum.TO, values?.[QueryStringEnum.TO] || "");

    customSelectFields?.map((e) => {
      query.set(e?.name, values?.[e?.name]);
    });
    setQuery(query);
  };

  let customInputValidationSchema: any = useMemo(() => {
    const requiredFields = [
      ...(customTextFields?.filter((e) => e?.isRequired) || []),
      ...(customSelectFields?.filter((e) => e?.isRequired) || []),
    ];
    return Object.fromEntries(
      requiredFields?.map((e) => [
        e?.name,
        yup.string().required(e?.errorMessage),
      ]) ?? [],
    );
  }, [customTextFields, customSelectFields]);

  const validationSchema = yup
    .object()
    .shape({
      ...(haveGradeGroupFilter && isGradeRequired && !isStudentRole
        ? { grade_id: yup?.string().required("Grade is required") }
        : {}),
      ...(haveYearFilter && isYearRequired && !isStudentRole
        ? { year_id: yup?.string().required("Year is required") }
        : {}),
      ...(haveExamFilter && isExamRequired
        ? { exam_id: yup?.string().required("Exam is required") }
        : {}),
      ...(haveFiscalMonthFilter && isFiscalMonthRequired
        ? { month: yup?.string().required("Month is required") }
        : {}),
      ...(haveDateFilter && submitValidation?.isDateRequired
        ? { date: yup?.string().required("Date is required") }
        : {}),
      ...(haveStaffFilter && isStaffRequired
        ? { staff_id: yup?.string().required("Staff is required") }
        : {}),
      ...(haveSchoolFilter && isSchoolRequired
        ? { school_id: yup?.string().required("School is required") }
        : {}),
      ...(haveDateRangeFilter && submitValidation?.isDateRangeRequired
        ? {
            [QueryStringEnum.DATE_FILTER_TYPE]: yup
              ?.string()
              .required("Date filter is required"),
          }
        : {}),
      ...(haveFromToDateFilter && submitValidation?.isToFromRequired
        ? {
            to: yup
              .string()
              .test(
                "custom-validation",
                "Invalid field value",
                function (value) {
                  const { message, isError } = validateDateHandler(value, {
                    minDate: this.parent.from,
                  });
                  if (submitValidation?.isToFromRequired && !value) {
                    return this.createError({
                      path: "to",
                      message: "To is required",
                    });
                  }
                  return (
                    !isError ||
                    this.createError({
                      path: "to",
                      message: message,
                    })
                  );
                },
              ),
            from: yup.string().required("From is required"),
          }
        : {}),
      ...customInputValidationSchema,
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
        staff_id: staff_id || "",
        date: date || defaultValue?.date || "",
        exam_id: exam_id || "",
        question_type: question_type || "",
        question_category_id: question_category_id || "",
        notice_type_id: notice_type_id || "",
        search: search || "",
        exam_type_id: exam_type_id || "",
        event_type: event_type || "",
        event_target_id: event_target_id || "",
        leave_request: leave_request || "",
        from: from || "",
        to: to || "",
        month: month || "",
        school_id: "",
        [QueryStringEnum.DATE_FILTER_TYPE]: dateFilterType || "",
        ...Object.fromEntries(
          customSelectFields?.map((e) => [
            e?.name,
            e?.isMultiple ? [] : e?.defaultValue || "",
          ]) ?? [],
        ),
        ...Object.fromEntries(
          customTextFields?.map((e) => [e?.name, ""]) ?? [],
        ),
      }}
      onSubmit={onSubmit}
    >
      {({ values }) => {
        return (
          <Form className={"flex flex-col gap-2"}>
            {(configuration?.filterLeftChildren ||
              configuration?.filterRightChildren) && (
              <div
                className={
                  "flex flex-1 gap-2 justify-end border-b-[1px] pb-2 mb-2"
                }
              >
                {configuration?.filterRightChildren}
                {configuration?.filterLeftChildren}
              </div>
            )}
            <PropsChildComponent
              doSubmitOnChange={configuration?.doSubmitOnChange}
            />
            <div
              className={`w-full flex  flex-row justify-between items-start gap-2`}
            >
              <div
                className={`w-full grid items-start grid-cols-${
                  configuration?.inputNumberColumns || 3
                } gap-2`}
              >
                {haveSearchFilter && (
                  <MyTextField
                    type={"search"}
                    placeholder={"Search"}
                    inputSize={"sm"}
                    name={QueryStringEnum.SEARCH}
                    label={"Search"}
                  />
                )}
                {haveSchoolFilter && isLocalLevelRole && (
                  <MySelectField
                    inputSize={"sm"}
                    label={"School"}
                    isRequired={isSchoolRequired}
                    option={{
                      selectOptions: decodeSchoolOptionsHandler(schoolOptions),
                      defaultLabel: "Select School",
                    }}
                    name={QueryStringEnum.SCHOOL}
                  />
                )}
                <GradeGroupForm
                  year={{
                    hide: isStudentRole || !haveYearFilter,
                    isNotRequired: !isYearRequired,
                  }}
                  yearType={yearType}
                  grade={{
                    hide: isStudentRole || !haveGradeGroupFilter,
                    isNotRequired: !isGradeRequired,
                  }}
                  section={{
                    hide:
                      isStudentRole ||
                      hideSectionFilter ||
                      !haveGradeGroupFilter,
                  }}
                  level={{
                    hide: isStudentRole || !haveGradeGroupFilter,
                  }}
                  fiscalYearSelectionField={fiscalYearSelectValue}
                  stream={{
                    hide: isStudentRole || !haveGradeGroupFilter,
                  }}
                  grade_subject={{
                    hide: !haveSubjectFilter,
                    isNotRequired: true,
                  }}
                  grade_exam={{
                    hide: !haveExamFilter,
                    isNotRequired: isExamRequired,
                  }}
                  showAttendanceSubject={haveAttendanceSubjectFilter}
                  inputSize={"sm"}
                  showLabel={true}
                />
                {haveIdenticalLevelFilter &&
                  profileDetails?.preference?.features?.show_level && (
                    <MySelectField
                      inputSize={"sm"}
                      label={"Level"}
                      option={{
                        selectOptions:
                          decodeGradeLevelOptionsHandler(gradeLevelOptions),
                        defaultLabel: "Select Level",
                      }}
                      name={QueryStringEnum.LEVEL_ID}
                    />
                  )}
                {haveIdenticalStreamFilter &&
                  profileDetails?.preference?.features?.show_stream && (
                    <MySelectField
                      inputSize={"sm"}
                      label={"Stream"}
                      option={{
                        selectOptions:
                          decodeStreamOptionsHandler(streamOptions),
                        defaultLabel: "Select Stream",
                      }}
                      name={QueryStringEnum.STREAM_ID}
                    />
                  )}
                {haveFiscalMonthFilter && (
                  <MySelectField
                    inputSize={"sm"}
                    label={"Month"}
                    isRequired={isFiscalMonthRequired}
                    option={{
                      selectOptions: getFiscalMonthOptionHandler(),
                      defaultLabel: "Select Type",
                    }}
                    name={QueryStringEnum.MONTH}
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
                {haveStaffFilter && (
                  <MySelectField
                    inputSize={"sm"}
                    isRequired={isStaffRequired}
                    label={"Staff"}
                    option={{
                      selectOptions: decodeStaffOptionsHandler(staffOptions),
                      defaultLabel: "Select Staff",
                    }}
                    name={QueryStringEnum.STAFF_ID}
                  />
                )}
                {haveQuestionCategoryFilter && (
                  <MySelectField
                    inputSize={"sm"}
                    option={{
                      selectOptions: decodeQuestionCategoryOptionsHandler(
                        questionCategoryOptions,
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
                {customSelectFields?.length > 0 &&
                  customSelectFields?.map((e, key) => {
                    return (
                      <MySelectField
                        isRequired={e?.isRequired}
                        isCreatable={e?.isCreatable}
                        key={key}
                        inputSize={"sm"}
                        name={e?.name}
                        option={{
                          selectOptions: e?.options,
                          defaultLabel: e?.placeholder,
                          callbackHandler(value) {
                            if (typeof e?.callbackHandler === "function") {
                              e?.callbackHandler(value);
                            }
                          },
                        }}
                        label={e?.label}
                      />
                    );
                  })}
                {customTextFields?.length > 0 &&
                  customTextFields?.map((e, key) => {
                    return (
                      <MyTextField
                        key={key}
                        inputSize={"sm"}
                        name={e?.name}
                        isRequired={e?.isRequired}
                        placeholder={e?.placeholder}
                        label={e?.label}
                      />
                    );
                  })}
                {haveDateRangeFilter && <DateRangeFilterForm />}
                {haveDateFilter && (
                  <AD_BSForm
                    isRequired={submitValidation?.isDateRequired}
                    label={custom_label?.forDate || "Date"}
                    inputSize={"sm"}
                    name={QueryStringEnum.DATE}
                  />
                )}
                {(haveFromToDateFilter ||
                  values?.[QueryStringEnum.DATE_FILTER_TYPE] ===
                    DateFilterTypeEnum.CUSTOM) && (
                  <>
                    <AD_BSForm
                      isRequired={submitValidation?.isToFromRequired}
                      label={"From"}
                      inputSize={"sm"}
                      name={QueryStringEnum.FROM}
                    />
                    <AD_BSForm
                      isRequired={submitValidation?.isToFromRequired}
                      label={"To"}
                      inputSize={"sm"}
                      name={QueryStringEnum.TO}
                    />
                  </>
                )}
              </div>
              <div className={`flex items-end gap-2 mt-7`}>
                {!configuration?.doSubmitOnChange && (
                  <MyButton
                    type={"submit"}
                    name={configuration?.filterButtonTitle || "Apply"}
                    iconType={
                      configuration?.filterButtonIcon || IconTypeEnum.FILTER
                    }
                    size={"sm"}
                  />
                )}
              </div>
            </div>
            {configuration?.filterBottomChildren && (
              <div>{configuration?.filterBottomChildren}</div>
            )}
          </Form>
        );
      }}
    </Formik>
  );
}

function PropsChildComponent({
  doSubmitOnChange,
}: {
  doSubmitOnChange: boolean;
}) {
  const { values, handleSubmit } = useFormikContext<any>();
  useEffect(() => {
    if (doSubmitOnChange) {
      handleSubmit();
    }
  }, [values, doSubmitOnChange]);
  return <></>;
}

export default FilterComponent;
