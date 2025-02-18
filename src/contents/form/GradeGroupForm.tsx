import React, { useContext, useEffect, useMemo } from "react";
import dot from "dot-object";

import {
  decodeFiscalYearOptionsHandler,
  decodeGradeExamOptionsHandler,
  decodeGradeLevelOptionsHandler,
  decodeGradeOptionsHandler,
  decodeGradeSubjectOptionsHandler,
  decodeSectionOptionsHandler,
  decodeStreamOptionsHandler,
  decodeYearOptionsHandler,
} from "utils";
import { useOptionHook } from "hooks";
import { useFormikContext } from "formik";
import { MySelectField } from "components";
import { AppContext, OptionContext } from "context";
import {
  CountryEnum,
  GradeGroupFormFieldInterface,
  GradeInterface,
  YearTypeEnum,
} from "interfaces";

interface fieldInterface {
  isNotRequired?: boolean;
  hide?: boolean;
  onChange?(value: string): any;
}
interface PropsInterface {
  showLabel?: boolean;
  inputSize?: "sm" | "md" | "lg";
  customInputStyle?: {
    width?: string;
  };
  fiscalYearSelectionField?: "name" | "id";
  yearType?: YearTypeEnum;
  section?: fieldInterface;
  grade?: fieldInterface;
  year?: fieldInterface;
  level?: fieldInterface;
  stream?: fieldInterface;
  grade_subject?: fieldInterface;
  grade_exam?: fieldInterface;
  prefixName?: string;
  showAttendanceSubject?: boolean;
  shouldNotValidateField?: boolean;
}
function GradeGroupForm({
  showLabel,
  level,
  grade,
  section,
  year,
  stream,
  inputSize,
  customInputStyle,
  prefixName,
  grade_subject,
  grade_exam,
  fiscalYearSelectionField,
  yearType = YearTypeEnum.ACADEMIC,
  shouldNotValidateField,
  showAttendanceSubject,
}: PropsInterface) {
  let { values, setFieldValue } =
    useFormikContext<GradeGroupFormFieldInterface>();

  const {
    options: { yearOptions, gradeOptions, fiscalYearOptions },
    optionObjects: {
      gradeOptionsObject,
      subjectOptionsObject,
      examOptionsObject,
      sectionOptionsObject,
      streamOptionsObject,
      gradeLevelOptionsObject,
    },
  } = useContext(OptionContext);

  const {
    state: { activeYear, fiscalActiveYear, profileDetails },
  } = useContext(AppContext);
  const preferences = profileDetails?.preference?.features;
  const {
    gradeSubjectOptions,
    gradeExamOptions,
    getGradeSubjectsByYear,
    getSectionOptionsHandler,
    getStreamOptionsHandler,
    getGradeLevelOptionsHandler,
    getGradeExamHandler,
  } = useOptionHook();
  const fieldFormikName = useMemo(() => {
    let defaultName = {
      year: "year_id",
      grade: "grade_id",
      section: "section_id",
      stream: "stream_id",
      level: "level_id",
      subject: "subject_id",
      exam: "exam_id",
      shouldHaveStreamID: "shouldHaveStreamID",
      shouldHaveSubjectID: "shouldHaveSubjectID",
      shouldHaveLevelID: "shouldHaveLevelID",
      shouldHaveSectionID: "shouldHaveSectionID",
    };
    if (prefixName) {
      Object.keys(defaultName)?.forEach((e) => {
        defaultName[e] = prefixName + defaultName[e];
      });
    }
    return defaultName;
  }, [prefixName]);

  const gradeValue = dot.pick(fieldFormikName?.grade, values);
  const yearValue = dot.pick(fieldFormikName?.year, values);
  const sectionValue = dot.pick(fieldFormikName?.section, values);
  const streamValue = dot.pick(fieldFormikName?.stream, values);
  const levelValue = dot.pick(fieldFormikName?.level, values);
  const shouldHaveSectionID = dot.pick(
    fieldFormikName?.shouldHaveSectionID,
    values,
  );
  const shouldHaveStreamID = dot.pick(
    fieldFormikName?.shouldHaveStreamID,
    values,
  );
  const shouldHaveLevelID = dot.pick(
    fieldFormikName?.shouldHaveLevelID,
    values,
  );
  const currentGradeDetails: GradeInterface = useMemo(() => {
    if (!gradeValue) return;
    return gradeOptionsObject?.[gradeValue];
  }, [gradeValue]);

  let sectionOptions = useMemo(
    () => getSectionOptionsHandler(gradeValue),
    [gradeValue, sectionOptionsObject],
  );
  let streamOptions = useMemo(
    () => getStreamOptionsHandler(gradeValue),
    [gradeValue, streamOptionsObject],
  );
  let levelOptions = useMemo(
    () => getGradeLevelOptionsHandler(gradeValue),
    [gradeValue, gradeLevelOptionsObject],
  );
  const showYear = !year?.hide;
  const showGrade = !grade?.hide;
  const showSection = !section?.hide && sectionOptions?.length > 0;
  const showStream =
    !stream?.hide && streamOptions?.length > 0 && preferences?.show_stream;
  const showLevel =
    !level?.hide && levelOptions?.length > 0 && preferences?.show_level;
  const showSubject = grade_subject && !grade_subject?.hide;
  const showGradeExam = grade_exam && !grade_exam?.hide;
  const isSectionOptional = section?.isNotRequired;
  const canFetchGradeRelatedOptions = (isSectionOptional?: boolean) => {
    if (shouldHaveLevelID && !levelValue) {
      return false;
    }
    if (shouldHaveStreamID && !streamValue) {
      return false;
    }
    return !(!isSectionOptional && shouldHaveSectionID && !sectionValue);
  };
  // set active year
  useEffect(() => {
    (async () => {
      if (!yearValue) {
        if (yearType === YearTypeEnum.ACADEMIC && activeYear) {
          await setFieldValue(fieldFormikName?.year, activeYear);
        } else if (yearType === YearTypeEnum.FISCAL && fiscalActiveYear) {
          await setFieldValue(fieldFormikName?.year, fiscalActiveYear);
        }
      }
    })();
  }, [activeYear]);
  // set section default value
  useEffect(() => {
    (async () => {
      if (!sectionValue && sectionOptions?.length > 0 && showSection) {
        const currentState = dot.pick(fieldFormikName?.section, values);
        if (currentState == sectionOptions?.[0].id) return;
        await setFieldValue(fieldFormikName.section, sectionOptions?.[0].id);
      }
    })();
  }, [gradeValue, sectionOptions, showSection]);
  // set stream default value
  useEffect(() => {
    (async () => {
      if (!streamValue && streamOptions?.length > 0 && showStream) {
        const currentState = dot.pick(fieldFormikName?.stream, values);
        if (currentState == streamOptions?.[0].id) return;
        await setFieldValue(fieldFormikName.stream, streamOptions?.[0].id);
      }
    })();
  }, [gradeValue, streamOptions, showStream]);
  // set level default value
  useEffect(() => {
    (async () => {
      if (!levelValue && levelOptions?.length > 0 && showLevel) {
        const currentState = dot.pick(fieldFormikName?.level, values);
        if (currentState == levelOptions?.[0].id) return;
        await setFieldValue(fieldFormikName.level, levelOptions?.[0].id);
      }
    })();
  }, [gradeValue, levelOptions, showLevel]);
  // get subject options
  useEffect(() => {
    (async () => {
      if (
        (showSubject || showAttendanceSubject) &&
        gradeValue &&
        canFetchGradeRelatedOptions(true)
      ) {
        await getGradeSubjectsByYear(gradeValue, yearValue, {
          stream_id: streamValue,
          level_id: levelValue,
        });
      }
    })();
  }, [showSubject, gradeValue, yearValue, levelValue, streamValue]);
  // get grade_exam options
  useEffect(() => {
    (async () => {
      if (showGradeExam && gradeValue && canFetchGradeRelatedOptions(true)) {
        await getGradeExamHandler(gradeValue, yearValue, {
          stream_id: streamValue,
          level_id: levelValue,
        });
      }
    })();
  }, [showGradeExam, gradeValue, yearValue, levelValue, streamValue]);

  // update shouldHaveStreamID status to check required
  useEffect(() => {
    (async () => {
      if (shouldNotValidateField) return;
      const currentState = dot.pick(
        fieldFormikName?.shouldHaveStreamID,
        values,
      );
      if (showLevel && gradeValue && levelOptions?.length > 0) {
        if (currentState) return;
        await setFieldValue(fieldFormikName?.shouldHaveLevelID, true);
      } else {
        if (!currentState) return;
        await setFieldValue(fieldFormikName?.shouldHaveLevelID, false);
      }
    })();
  }, [gradeValue, showLevel, shouldNotValidateField]);
  useEffect(() => {
    (async () => {
      const currentState = dot.pick(
        fieldFormikName?.shouldHaveSubjectID,
        values,
      );
      const isSubjectWiseAttendance =
        gradeOptionsObject[gradeValue]?.subject_wise_attendance;
      if (showAttendanceSubject && gradeValue && isSubjectWiseAttendance) {
        if (currentState) return;
        await setFieldValue(fieldFormikName?.shouldHaveSubjectID, true);
      } else {
        if (!currentState) return;
        await setFieldValue(fieldFormikName?.shouldHaveSubjectID, false);
      }
    })();
  }, [gradeValue, shouldNotValidateField, showAttendanceSubject]);
  useEffect(() => {
    (async () => {
      if (shouldNotValidateField) return;
      const currentState = dot.pick(
        fieldFormikName?.shouldHaveStreamID,
        values,
      );
      if (showStream && gradeValue && streamOptions?.length > 0) {
        if (currentState) return;
        await setFieldValue(fieldFormikName?.shouldHaveStreamID, true);
      } else {
        if (!currentState) return;
        await setFieldValue(fieldFormikName?.shouldHaveStreamID, false);
      }
    })();
  }, [gradeValue, showStream, shouldNotValidateField]);
  useEffect(() => {
    (async () => {
      if (shouldNotValidateField || isSectionOptional) return;
      const currentState = dot.pick(
        fieldFormikName?.shouldHaveSectionID,
        values,
      );
      if (showSection && gradeValue && sectionOptions?.length > 0) {
        if (currentState == true) return;
        await setFieldValue(fieldFormikName?.shouldHaveSectionID, true);
      } else {
        if (!currentState) return;
        await setFieldValue(fieldFormikName?.shouldHaveSectionID, false);
      }
    })();
  }, [gradeValue, showSection, shouldNotValidateField, isSectionOptional]);
  const isSubjectWiseAttendance = useMemo(() => {
    if (!values?.grade_id || !showAttendanceSubject) {
      return false;
    }
    return gradeOptionsObject[gradeValue]?.subject_wise_attendance;
  }, [values?.grade_id, showAttendanceSubject]);
  return (
    <>
      {showGrade && (
        <MySelectField
          inputSize={inputSize}
          isRequired={!showLabel ? false : !grade?.isNotRequired}
          customStyle={{
            width: customInputStyle?.width,
          }}
          option={{
            selectOptions: decodeGradeOptionsHandler(gradeOptions),
            defaultLabel: "Select Grade",
            callbackHandler(value) {
              showSection && setFieldValue(fieldFormikName?.section, "");
              showStream && setFieldValue(fieldFormikName?.stream, "");
              showLabel && setFieldValue(fieldFormikName?.level, "");
              typeof grade?.onChange === "function" && grade?.onChange(value);
            },
          }}
          label={showLabel ? "Grade" : ""}
          name={fieldFormikName?.grade}
        />
      )}
      {showLevel && currentGradeDetails?.show_levels ? (
        <MySelectField
          inputSize={inputSize}
          disabled={!gradeValue}
          isRequired={!showLabel ? false : !level?.isNotRequired}
          customStyle={{
            width: customInputStyle?.width,
          }}
          option={{
            selectOptions: decodeGradeLevelOptionsHandler(levelOptions),
            defaultLabel: "Select Level",
            callbackHandler(value) {
              typeof level?.onChange === "function" && level?.onChange(value);
            },
          }}
          label={showLabel ? "Level" : ""}
          name={fieldFormikName?.level}
        />
      ) : (
        <></>
      )}
      {showStream && currentGradeDetails?.show_streams ? (
        <MySelectField
          inputSize={inputSize}
          disabled={!gradeValue}
          isRequired={!showLabel ? false : !stream?.isNotRequired}
          customStyle={{
            width: customInputStyle?.width,
          }}
          option={{
            selectOptions: decodeStreamOptionsHandler(streamOptions),
            defaultLabel: "Select Stream",
            callbackHandler(value) {
              typeof stream?.onChange === "function" && stream?.onChange(value);
            },
          }}
          label={showLabel ? "Stream" : ""}
          name={fieldFormikName?.stream}
        />
      ) : (
        <></>
      )}
      {showSection && (
        <MySelectField
          inputSize={inputSize}
          disabled={!gradeValue}
          isRequired={!showLabel ? false : !section?.isNotRequired}
          customStyle={{
            width: customInputStyle?.width,
          }}
          option={{
            selectOptions: decodeSectionOptionsHandler(sectionOptions),
            defaultLabel: "Select Section",
            callbackHandler(value) {
              typeof section?.onChange === "function" &&
                section?.onChange(value);
            },
          }}
          label={showLabel ? "Section" : ""}
          name={fieldFormikName?.section}
        />
      )}
      {showSubject || isSubjectWiseAttendance ? (
        <MySelectField
          inputSize={inputSize}
          disabled={!gradeValue}
          isRequired={!grade_subject?.isNotRequired}
          customStyle={{
            width: customInputStyle?.width,
          }}
          option={{
            selectOptions: decodeGradeSubjectOptionsHandler(
              gradeSubjectOptions,
              subjectOptionsObject,
            ),
            defaultLabel: "Select Subject",
            callbackHandler(value) {
              typeof section?.onChange === "function" &&
                section?.onChange(value);
            },
          }}
          label={showLabel ? "Subject" : ""}
          name={fieldFormikName?.subject}
        />
      ) : (
        <></>
      )}
      {showGradeExam && (
        <MySelectField
          inputSize={inputSize}
          disabled={!gradeValue}
          isRequired={!grade_subject?.isNotRequired}
          customStyle={{
            width: customInputStyle?.width,
          }}
          option={{
            selectOptions: decodeGradeExamOptionsHandler(
              gradeExamOptions,
              examOptionsObject,
            ),
            defaultLabel: "Select exam",
            callbackHandler(value) {
              typeof grade_exam?.onChange === "function" &&
                grade_exam?.onChange(value);
            },
          }}
          label={showLabel ? "Exam" : ""}
          name={fieldFormikName?.exam}
        />
      )}
      {showYear && (
        <MySelectField
          inputSize={inputSize}
          isRequired={!showLabel ? false : !year?.isNotRequired}
          customStyle={{
            width: customInputStyle?.width,
          }}
          option={{
            selectOptions:
              yearType == YearTypeEnum.FISCAL
                ? decodeFiscalYearOptionsHandler(
                    fiscalYearOptions,
                    CountryEnum.NEPAL,
                    fiscalYearSelectionField,
                  )
                : decodeYearOptionsHandler(yearOptions),
            defaultLabel: "Select Year",
            callbackHandler(value) {
              typeof year?.onChange === "function" && year?.onChange(value);
            },
          }}
          label={
            showLabel
              ? yearType === YearTypeEnum.FISCAL
                ? "Fiscal Year"
                : "Year"
              : ""
          }
          name={fieldFormikName.year}
        />
      )}
    </>
  );
}

export default GradeGroupForm;
