import React, { useContext, useEffect, useMemo } from "react";
import { useFormikContext } from "formik";

import { MySelectField, MyTextField } from "components";
import {
  decodeExamOptionsHandler,
  decodeGradeOptionsHandler,
  decodeSectionOptionsHandler,
  decodeYearOptionsHandler,
  getStudentNameHandler,
} from "utils";
import { SelectOptionInterface, YearTypeEnum } from "interfaces";
import { OptionContext } from "context";
import { useOptionHook } from "hooks";

import { DataContext } from "../context";
import { ResultFormikValue } from "../helpers";
import { ResultFormikInterface } from "../interfaces";
import "./styles.css";

function ResultForm() {
  const { values, setFieldValue } = useFormikContext<ResultFormikInterface>();
  const {
    handlers: { getDetailsHandler },
    students,
    examRoutine,
  } = useContext(DataContext);
  const {
    options: { gradeOptions, yearOptions, examOptions },
    optionObjects: { subjectOptionsObject },
  } = useContext(OptionContext);
  const { getSectionOptionsHandler } = useOptionHook({
    yearID: values?.year_id,
    gradeID: values?.grade_id,
  });
  const sectionOptions = getSectionOptionsHandler(values?.grade_id);
  const subjectOptions: SelectOptionInterface[] = examRoutine?.details?.map(
    (e) => {
      return {
        value: e?.subject_id,
        label: subjectOptionsObject[e?.subject_id]?.name || "-",
      };
    }
  );
  useEffect(() => {
    (async () => {
      if (
        values?.grade_id &&
        values?.section_id &&
        values?.year_id &&
        values?.exam_id
      ) {
        const query = {
          grade_id: values?.grade_id,
          section_id: values?.section_id,
          year_id: values?.year_id,
          exam_id: values?.exam_id,
        };
        await getDetailsHandler(query);
      }
    })();
  }, [
    values?.grade_id,
    values?.year_id,
    values?.section_id,
    values?.subject_id,
    values?.exam_id,
  ]);
  useEffect(() => {
    setFieldValue(
      "marks",
      students?.map((e) => {
        return ResultFormikValue?.marksValues({
          student_id: e?.id,
        });
      })
    );
  }, [students]);
  const isSubjectSelected = values?.subject_id ? true : false;
  return (
    <>
      <div className={"grid grid-cols-5 gap-4 items-start"}>
        <MySelectField
          inputSize={"sm"}
          isRequired
          option={{
            selectOptions: decodeYearOptionsHandler(
              yearOptions,
              YearTypeEnum.ACADEMIC
            ),
            callbackHandler(value) {
              setFieldValue("subject_id", "");
            },
          }}
          label={"Year"}
          name={"year_id"}
        />
        <MySelectField
          inputSize={"sm"}
          isRequired
          option={{
            selectOptions: decodeGradeOptionsHandler(gradeOptions),
            callbackHandler(value) {
              setFieldValue("subject_id", "");
              setFieldValue("section_id", "");
            },
          }}
          label={"Grade"}
          name={"grade_id"}
        />
        <MySelectField
          inputSize={"sm"}
          isRequired
          option={{
            selectOptions: decodeSectionOptionsHandler(sectionOptions),
          }}
          label={"Section"}
          name={"section_id"}
        />
        <MySelectField
          inputSize={"sm"}
          isRequired
          option={{
            selectOptions: decodeExamOptionsHandler(examOptions),
          }}
          disabled={!values?.year_id || !values?.grade_id}
          label={"Exam"}
          name={"exam_id"}
        />
        <MySelectField
          inputSize={"sm"}
          option={{
            selectOptions: subjectOptions,
          }}
          label={"Subject"}
          name={"subject_id"}
          disabled={!values?.exam_id}
        />
      </div>
      {values?.marks?.length > 0 && (
        <table
          className={
            "studentAttendance table rounded-full text-[14px] rounded-md  table-auto overflow-x-scroll"
          }
        >
          <tr>
            <th rowSpan={2}>Roll No.</th>
            <th rowSpan={2}>Student Name</th>
            <th colSpan={isSubjectSelected ? 3 : 4}>
              <div className={"text-center"}>Marks</div>
            </th>
          </tr>
          <tr>
            {!isSubjectSelected && <th>Subjects</th>}
            <th>TH</th>
            <th>PR</th>
            <th>CAS</th>
          </tr>
          <tbody>
            {values?.marks?.map((e, key) => {
              return <ResultRowComponent key={key} index={key} />;
            })}
          </tbody>
        </table>
      )}
    </>
  );
}
const ResultRowComponent = ({ index }: { index: number }) => {
  const { values } = useFormikContext<ResultFormikInterface>();
  const {
    optionObjects: { subjectOptionsObject },
  } = useContext(OptionContext);
  const { examRoutine, students } = useContext(DataContext);
  const studentDetails = students?.find(
    (e) => e?.id == values?.marks[index]?.student_id
  );
  const isGlobalSubjectSelected = values?.subject_id ? true : false;

  const subjectOptions: SelectOptionInterface[] = examRoutine?.details?.map(
    (e) => {
      return {
        value: e?.subject_id,
        label: subjectOptionsObject[e?.subject_id]?.name || "-",
      };
    }
  );
  const subjectExamDetails = examRoutine?.details?.find((e) =>
    values?.subject_id
      ? e?.subject_id == values?.subject_id
      : e?.subject_id === values?.marks[index]?.subject_id
  );
  const prFullMarks = subjectExamDetails?.full_marks?.pr_full_marks;
  const thFullMarks = subjectExamDetails?.full_marks?.th_full_marks;
  const currentRowFields = useMemo(() => {
    return values?.marks[index];
  }, [values?.marks[index]]);

  return (
    <tr>
      <td>{studentDetails?.roll_no || ""}.</td>
      <td>{getStudentNameHandler(studentDetails)}</td>
      {!isGlobalSubjectSelected && (
        <td>
          <MySelectField
            option={{
              selectOptions: subjectOptions,
            }}
            inputSize={"sm"}
            name={`marks.${index}.subject_id`}
          />
        </td>
      )}
      <td>
        <MyTextField
          type={"number"}
          maxNumber={thFullMarks}
          inputSize={"sm"}
          disabled={!currentRowFields?.subject_id && !isGlobalSubjectSelected}
          placeholder={"Theory marks"}
          name={`marks.${index}.obtained_marks.th`}
        />
      </td>
      <td>
        <MyTextField
          type={"number"}
          maxNumber={prFullMarks}
          disabled={!currentRowFields?.subject_id && !isGlobalSubjectSelected}
          inputSize={"sm"}
          placeholder={"Practical marks"}
          name={`marks.${index}.obtained_marks.pr`}
        />
      </td>
      <td>
        <MyTextField
          type={"number"}
          inputSize={"sm"}
          placeholder={"CAS marks"}
          disabled={!currentRowFields?.subject_id && !isGlobalSubjectSelected}
          name={`marks.${index}.obtained_marks.cas`}
        />
      </td>
    </tr>
  );
};

export default ResultForm;
