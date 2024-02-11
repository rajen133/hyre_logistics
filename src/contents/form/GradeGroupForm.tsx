import React, { useContext, useEffect } from "react";
import { MySelectField } from "components";
import {
  decodeGradeLevelOptionsHandler,
  decodeGradeOptionsHandler,
  decodeSectionOptionsHandler,
  decodeStreamOptionsHandler,
  decodeYearOptionsHandler,
} from "utils";
import { AppContext, OptionContext } from "context";
import { useFormikContext } from "formik";
import { useOptionHook } from "hooks";
import { GradeGroupFieldInterface } from "interfaces";

interface fieldInterface {
  isNotRequired?: boolean;
  hide?: boolean;
  onChange?(value: string);
}
interface PropsInterface {
  showLabel?: boolean;
  inputSize?: "sm" | "md" | "lg";
  customInputStyle?: {
    width?: string;
  };
  section?: fieldInterface;
  grade?: fieldInterface;
  year?: fieldInterface;
  level?: fieldInterface;
  stream?: fieldInterface;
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
}: PropsInterface) {
  const { values, setFieldValue } =
    useFormikContext<GradeGroupFieldInterface>();
  const {
    options: { yearOptions, gradeOptions },
  } = useContext(OptionContext);
  const {
    state: { activeYear },
  } = useContext(AppContext);
  const {
    getSectionOptionsHandler,
    getStreamOptionsHandler,
    getGradeLevelOptionsHandler,
  } = useOptionHook();
  let sectionOptions = getSectionOptionsHandler(values?.grade_id);
  const streamOptions = getStreamOptionsHandler(values?.grade_id);
  const levelOptions = getGradeLevelOptionsHandler(values?.grade_id);
  const gradeValue = values?.grade_id;
  const showYear = !year?.hide;
  const showGrade = !grade?.hide;
  const showSection = !section?.hide && sectionOptions?.length > 0;
  const showStream = !stream?.hide && streamOptions?.length > 0;
  const showLevel = !level?.hide && levelOptions?.length > 0;
  const fieldFormikName = {
    year: "year_id",
    grade: "grade_id",
    section: "section_id",
    stream: "stream_id",
    level: "level_id",
    shouldHaveStreamID: "shouldHaveStreamID",
    shouldHaveLevelID: "shouldHaveLevelID",
    shouldHaveSectionID: "shouldHaveSectionID",
  };
  // set section default value
  useEffect(() => {
    if (
      !values?.[fieldFormikName?.section] &&
      sectionOptions?.length > 0 &&
      showSection
    ) {
      setFieldValue(fieldFormikName.section, sectionOptions?.[0].id);
    }
  }, [values?.[fieldFormikName?.grade], sectionOptions, showSection]);
  // set active year
  useEffect(() => {
    (async () => {
      if (!values?.[fieldFormikName?.year] && activeYear) {
        await setFieldValue(fieldFormikName?.year, activeYear);
      }
    })();
  }, [activeYear]);
  // update shouldHaveStreamID status to check required
  useEffect(() => {
    (async () => {
      if (
        showLevel &&
        values?.[fieldFormikName?.grade] &&
        levelOptions?.length > 0
      ) {
        await setFieldValue(fieldFormikName?.shouldHaveLevelID, true);
      } else {
        await setFieldValue(fieldFormikName?.shouldHaveLevelID, false);
      }
    })();
  }, [values?.[fieldFormikName?.grade], showLevel]);
  useEffect(() => {
    (async () => {
      if (
        showStream &&
        values?.[fieldFormikName?.grade] &&
        streamOptions?.length > 0
      ) {
        await setFieldValue(fieldFormikName?.shouldHaveStreamID, true);
      } else {
        await setFieldValue(fieldFormikName?.shouldHaveStreamID, false);
      }
    })();
  }, [values?.[fieldFormikName?.grade], showStream]);
  useEffect(() => {
    (async () => {
      if (
        showSection &&
        values?.[fieldFormikName?.grade] &&
        sectionOptions?.length > 0
      ) {
        await setFieldValue(fieldFormikName?.shouldHaveSectionID, true);
      } else {
        await setFieldValue(fieldFormikName?.shouldHaveSectionID, false);
      }
    })();
  }, [values?.[fieldFormikName?.grade], showSection]);
  return (
    <>
      {showGrade && (
        <MySelectField
          inputSize={inputSize}
          isRequired={!grade?.isNotRequired}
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
              typeof year?.onChange === "function" && year?.onChange(value);
            },
          }}
          label={showLabel ? "Grade" : ""}
          name={fieldFormikName?.grade}
        />
      )}
      {showLevel && (
        <MySelectField
          inputSize={inputSize}
          disabled={!gradeValue}
          isRequired={!level?.isNotRequired || showLabel}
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
      )}
      {showStream && (
        <MySelectField
          inputSize={inputSize}
          disabled={!gradeValue}
          isRequired={!stream?.isNotRequired || showLabel}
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
      )}
      {showSection && (
        <MySelectField
          inputSize={inputSize}
          disabled={!gradeValue}
          isRequired={!section?.isNotRequired}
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
      {showYear && (
        <MySelectField
          inputSize={inputSize}
          isRequired={!year?.isNotRequired}
          customStyle={{
            width: customInputStyle?.width,
          }}
          option={{
            selectOptions: decodeYearOptionsHandler(yearOptions),
            defaultLabel: "Select Year",
            callbackHandler(value) {
              typeof year?.onChange === "function" && year?.onChange(value);
            },
          }}
          label={showLabel ? "Year" : ""}
          name={fieldFormikName.year}
        />
      )}
    </>
  );
}

export default GradeGroupForm;
