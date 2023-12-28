import React, { useContext } from "react";
import { OptionContext } from "context";
import {
  MyADDateField,
  MyButton,
  MySelectField,
  MyTextField,
} from "components";
import {
  decodeGradeOptionsHandler,
  decodeGradeSubjectOptionsHandler,
  decodeSectionOptionsHandler,
  decodeYearOptionsHandler,
} from "utils";
import { useFormikContext } from "formik";
import { useOptionHook } from "hooks";
import { YearTypeEnum } from "interfaces";

import { DataContext } from "../context";
import { StudentAttendanceFormInterface } from "../interface";
import moment from "moment";

function AttendanceFilterForm({ setFilterExecuted }) {
  const { values, setFieldValue } =
    useFormikContext<StudentAttendanceFormInterface>();
  const {
    options: { gradeOptions, yearOptions },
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
  const onFilterSubmitHandler = () => {
    const { year_id, section_id, subject_id, date, grade_id } = values;
    if (year_id && section_id && subject_id && date && grade_id) {
      getDetailsHandler({
        grade_id: values?.grade_id,
        year_id: values?.year_id,
        section_id: values?.section_id,
        subject_id: values?.subject_id,
        date: moment(values?.date).format("YYYY-MM-DD"),
      });
      setFilterExecuted(true);
    }
  };

  return (
    <>
      <div className={"grid grid-cols-5 gap-2 items-start"}>
        <MySelectField
          isRequired
          inputSize={"sm"}
          option={{
            selectOptions: decodeYearOptionsHandler(
              yearOptions,
              YearTypeEnum.ACADEMIC
            ),
            callbackHandler(value) {
              setFieldValue("section_id", "");
              setFieldValue("subject_id", "");
            },
          }}
          label={"Year"}
          name={"year_id"}
        />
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
        <MyADDateField
          isRequired
          inputSize={"sm"}
          label={"Date"}
          name={"date"}
          maxDate={new Date()}
        />
      </div>
      <div className={"flex items-center justify-end gap-2"}>
        <MyButton
          size={"md"}
          type={"button"}
          onClick={onFilterSubmitHandler}
          name={"Filter"}
        />
      </div>
    </>
  );
}

export default AttendanceFilterForm;
