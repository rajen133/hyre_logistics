import React, { useContext, useEffect } from "react";
import { OptionContext } from "context";
import { MySelectField } from "components";
import { AD_BSForm } from "contents";
import {
  decodeGradeOptionsHandler,
  decodeGradeSubjectOptionsHandler,
  decodeSectionOptionsHandler,
} from "utils";
import { useFormikContext } from "formik";
import { useOptionHook } from "hooks";

import { DataContext } from "../context";
import { StudentAttendanceFormInterface } from "../interface";
import moment from "moment";

function AttendanceFilterForm({ setFilterExecuted }) {
  const { values, setFieldValue } =
    useFormikContext<StudentAttendanceFormInterface>();
  const {
    options: { gradeOptions },
    optionObjects: { subjectOptionsObject },
  } = useContext(OptionContext);
  const {
    handlers: { getDetailsHandler },
  } = useContext(DataContext);
  const { getSectionOptionsHandler, gradeSubjectOptions } = useOptionHook({
    yearID: values?.year_id,
    gradeID: values?.grade_id,
    fetchGradeSubject: true,
  });

  const sectionOptions = getSectionOptionsHandler(values?.grade_id);
  const { section_id, subject_id, date, grade_id } = values;

  useEffect(() => {
    if (section_id && subject_id && date && grade_id) {
      getDetailsHandler({
        grade_id: values?.grade_id,
        year_id: values?.year_id,
        section_id: values?.section_id,
        subject_id: values?.subject_id,
        date: moment(values?.date).format("YYYY-MM-DD"),
      });
      setFilterExecuted(true);
    }
  }, [section_id, subject_id, date, grade_id]);

  return (
    <>
      <div className={"grid grid-cols-4 gap-2 items-start"}>
        <MySelectField
          isRequired
          inputSize={"sm"}
          option={{
            selectOptions: decodeGradeOptionsHandler(gradeOptions),
            callbackHandler(value) {
              setFieldValue("section_id", "");
              setFieldValue("subject_id", "");
            },
          }}
          label={"Grade"}
          name={"grade_id"}
        />
        <MySelectField
          isRequired
          inputSize={"sm"}
          option={{
            selectOptions: decodeSectionOptionsHandler(sectionOptions),
          }}
          label={"Section"}
          disabled={!values?.grade_id}
          name={"section_id"}
        />
        <MySelectField
          isRequired
          inputSize={"sm"}
          option={{
            selectOptions: decodeGradeSubjectOptionsHandler(
              gradeSubjectOptions,
              subjectOptionsObject
            ),
          }}
          label={"Subject"}
          name={"subject_id"}
          disabled={!values?.grade_id}
        />
        <AD_BSForm
          isRequired
          inputSize={"sm"}
          label={"Date"}
          name={"date"}
          maxDate={new Date()}
        />
      </div>
    </>
  );
}

export default AttendanceFilterForm;
