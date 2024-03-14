import React, { useContext, useEffect } from "react";
import moment from "moment";

import { AppContext, OptionContext } from "context";
import { MySelectField } from "components";
import { AD_BSForm, GradeGroupForm } from "contents";
import { decodeGradeSubjectOptionsHandler, GradeGroupFormik } from "utils";
import { useFormikContext } from "formik";
import { useOptionHook } from "hooks";

import { AttendanceDataContext } from "../context";
import { StudentAttendanceFormInterface } from "../interface";
import { DateTypeEum } from "interfaces";

function AttendanceFilterForm({ setFilterExecuted }) {
  const { values } = useFormikContext<StudentAttendanceFormInterface>();
  const {
    optionObjects: { subjectOptionsObject, gradeOptionsObject },
  } = useContext(OptionContext);
  const {
    handlers: { getDetailsHandler },
  } = useContext(AttendanceDataContext);
  const { gradeSubjectOptions, canSelectGradeRelated } = useOptionHook({
    ...GradeGroupFormik.initialValue(values),
    fetchGradeSubject: true,
  });
  const gradeDetails = gradeOptionsObject[values?.grade_id];

  const {
    section_id,
    subject_id,
    date,
    grade_id,
    shouldHaveStreamID,
    shouldHaveLevelID,
    level_id,
    stream_id,
    year_id,
  } = values;

  useEffect(() => {
    if (
      (shouldHaveStreamID && !level_id) ||
      (shouldHaveStreamID && !stream_id)
    ) {
      return;
    }
    if (gradeDetails?.subject_wise_attendance && !subject_id) {
      return;
    }
    if (section_id && date && grade_id) {
      getDetailsHandler({
        grade_id,
        year_id,
        section_id,
        subject_id,
        stream_id,
        level_id,
        date: moment(values?.date).format("YYYY-MM-DD"),
      });
      setFilterExecuted(true);
    }
  }, [
    section_id,
    subject_id,
    date,
    grade_id,
    level_id,
    stream_id,
    shouldHaveStreamID,
    shouldHaveLevelID,
  ]);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const isBs =
    profileDetails?.preference?.default_datepicker == DateTypeEum.NEPALI;
  return (
    <>
      <div className={"grid grid-cols-4 gap-2 items-start"}>
        <GradeGroupForm year={{ hide: true }} inputSize={"sm"} showLabel />
        {gradeDetails?.subject_wise_attendance ? (
          <MySelectField
            isRequired
            inputSize={"sm"}
            option={{
              selectOptions: decodeGradeSubjectOptionsHandler(
                gradeSubjectOptions,
                subjectOptionsObject,
              ),
            }}
            label={"Subject"}
            name={"subject_id"}
            disabled={!canSelectGradeRelated()}
          />
        ) : (
          <></>
        )}

        <AD_BSForm
          isRequired
          inputSize={"sm"}
          label={"Date"}
          name={"date"}
          maxDate={isBs ? moment().add(1, "day").toDate() : new Date()}
        />
      </div>
    </>
  );
}

export default AttendanceFilterForm;
