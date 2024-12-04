import React, { useContext, useEffect, useMemo, useState } from "react";
import { useFormikContext } from "formik";

import {
  FormSubmitButtonsComponent,
  MySelectField,
  MyTextField,
  UserTableProfile,
  VirtualTableComponent,
} from "components";
import { decodeGradeExamOptionsHandler } from "utils";
import { GradeGroupForm } from "contents";
import { AppContext, OptionContext } from "context";

import { useAuthorizationHook, useOptionHook } from "hooks";
import {
  GradeExamInterface,
  SelectOptionInterface,
  StudentInterface,
} from "interfaces";

import { ResultFormikValue } from "../helpers";
import { ResultDataContext } from "../context";
import { ResultFormikInterface } from "../interfaces";

function ResultForm() {
  const [isMarkSet, setMarkSetStatus] = useState(false);
  const { values, setFieldValue } = useFormikContext<ResultFormikInterface>();
  const {
    handlers: { getDetailsHandler },
  } = useContext(ResultDataContext);
  const {
    handlers: { setLoadingState },
    state: { profileDetails },
  } = useContext(AppContext);
  const [studentOptionalSubjects, setStudentOptionSubjects] = useState<{
    [student_id: string]: string[];
  }>({});

  const [gradeExamOptions, setGradeExamOptions] = useState<
    GradeExamInterface[]
  >([]);
  const [students, setStudents] = useState<StudentInterface[]>([]);
  const {
    getGradeExamHandler,
    getGradeStudentHandler,
    canSelectGradeRelated,
    getStudentOptionalSubjectsHandler,
    gradeSubjectOptions,
  } = useOptionHook({
    ...values,
    fetchGradeSubject: true,
  });

  const { canHavePRMarks, canHaveTHMarks, canHaveCASMarks } =
    useAuthorizationHook();

  useEffect(() => {
    (async () => {
      await setFieldValue("exam_id", "");
      await setFieldValue("subject_id", "");
      if (canSelectGradeRelated()) {
        setLoadingState(true);

        const res = await Promise.all([
          getGradeExamHandler(values?.grade_id, values?.year_id, {
            level_id: values?.level_id,
            stream_id: values?.stream_id,
          }),
          getGradeStudentHandler(values?.grade_id, values?.year_id, {
            level_id: values?.level_id,
            stream_id: values?.stream_id,
            section_id: values?.section_id,
          }),
          getStudentOptionalSubjectsHandler({
            year_id: values?.year_id,
            grade_id: values?.grade_id,
            level_id: values?.level_id,
            stream_id: values?.stream_id,
            section_id: values?.section_id,
          }),
        ]);

        setStudents(res?.[1] || []);
        setGradeExamOptions(res?.[0] || []);
        setStudentOptionSubjects(res?.[2] || {});
        setLoadingState(false);
      } else {
        setGradeExamOptions([]);
        setStudents([]);
      }
    })();
  }, [
    values?.year_id,
    values?.grade_id,
    values?.level_id,
    values?.section_id,
    values?.stream_id,
    values?.shouldHaveLevelID,
    values?.shouldHaveStreamID,
  ]);

  useEffect(() => {
    (async () => {
      setMarkSetStatus(false);
      if (values?.exam_id && values?.subject_id && students?.length > 0) {
        setLoadingState(true);
        const res = await Promise.all([
          getDetailsHandler({
            year_id: values?.year_id,
            grade_id: values?.grade_id,
            level_id: values?.level_id,
            stream_id: values?.stream_id,
            section_id: values?.section_id,
            subject_id: values?.subject_id,
            exam_id: values?.exam_id,
          }),
        ]);

        const resultDetails = res?.[0];
        let tempStudents = (() => {
          if (!isOptionalSubject) {
            return students;
          } else {
            return students?.filter(
              (e) =>
                !(
                  isOptionalSubject &&
                  !studentOptionalSubjects?.[e?.id]?.some(
                    (e) => e == values?.subject_id,
                  )
                ),
            );
          }
        })();

        await setFieldValue(
          "marks",
          tempStudents?.map((e) => {
            const stdResultDetails = resultDetails?.find(
              (result: any) => result?.student_id == e?.id,
            );
            return ResultFormikValue.marksValues({
              ...e,
              obtained_marks: {
                pr: stdResultDetails?.obtained_marks?.pr,
                th: stdResultDetails?.obtained_marks?.th,
                cas: stdResultDetails?.obtained_marks?.cas,
              },
              student_id: e?.id,
            });
          }),
        );
        setMarkSetStatus(true);
        setLoadingState(false);
      } else {
        await setFieldValue("marks", []);
        await setFieldValue("subject_id", "");
      }
    })();
  }, [values?.exam_id, values?.subject_id, students]);
  const {
    optionObjects: { subjectOptionsObject },
  } = useContext(OptionContext);

  const examSubjects = useMemo(() => {
    if (!values?.exam_id) return [];

    let selectedExam = gradeExamOptions?.find(
      (e) => e?.exam_id === values?.exam_id,
    );

    return selectedExam?.details
      ?.sort((a, b) => {
        let aSubPriority = subjectOptionsObject[a?.subject_id]?.priority;
        let bSubPriority = subjectOptionsObject[b?.subject_id]?.priority;
        return aSubPriority - bSubPriority;
      })
      .map((e) => e);
  }, [values?.exam_id]);

  const getSubjectFullMarks = (subjectId: string) => {
    const subjectExamDetails = examSubjects?.find(
      (e) => e?.subject_id === subjectId,
    );
    const subjectDetails = gradeSubjectOptions?.find(
      (e) => e?.subject_id == subjectExamDetails?.subject_id,
    );

    const havePr = !!subjectExamDetails?.full_marks?.pr && canHavePRMarks;
    const haveTh = !!subjectExamDetails?.full_marks?.th && canHaveTHMarks;
    const haveCAS = !!subjectExamDetails?.full_marks?.cas && canHaveCASMarks;
    return {
      prFullMarks:
        typeof subjectExamDetails?.full_marks?.pr === "string"
          ? parseInt(subjectExamDetails?.full_marks?.pr)
          : subjectExamDetails?.full_marks?.pr,
      thFullMarks:
        typeof subjectExamDetails?.full_marks?.th === "string"
          ? parseInt(subjectExamDetails?.full_marks?.th)
          : subjectExamDetails?.full_marks?.th,
      casFullMarks:
        typeof subjectExamDetails?.full_marks?.cas === "string"
          ? parseInt(subjectExamDetails?.full_marks?.cas)
          : subjectExamDetails?.full_marks?.cas,
      prPassMarks:
        typeof subjectExamDetails?.pass_marks?.pr === "string"
          ? parseInt(subjectExamDetails?.pass_marks?.pr)
          : subjectExamDetails?.pass_marks?.pr,
      thPassMarks:
        typeof subjectExamDetails?.pass_marks?.th === "string"
          ? parseInt(subjectExamDetails?.pass_marks?.th)
          : subjectExamDetails?.pass_marks?.th,
      casPassMarks:
        typeof subjectExamDetails?.pass_marks?.cas === "string"
          ? parseInt(subjectExamDetails?.pass_marks?.cas)
          : subjectExamDetails?.pass_marks?.cas,
      havePr,
      haveTh,
      haveCAS,
      isOptionalSubject: !!subjectDetails?.is_optional,
    };
  };

  const showLists =
    values?.grade_id &&
    values?.year_id &&
    values?.exam_id &&
    values?.subject_id &&
    values?.marks?.length > 0;

  const {
    havePr,
    haveTh,
    haveCAS,
    thFullMarks,
    prFullMarks,
    casFullMarks,
    casPassMarks,
    thPassMarks,
    prPassMarks,
    isOptionalSubject,
  } = useMemo(() => {
    return getSubjectFullMarks(values?.subject_id);
  }, [values?.subject_id]);

  const subjectOptions: SelectOptionInterface[] = (() => {
    return examSubjects?.map((e) => {
      return {
        label: `[${subjectOptionsObject[e?.subject_id]
          ?.code}] ${subjectOptionsObject[e?.subject_id]?.name}`,
        value: e?.subject_id,
      };
    });
  })();

  const ResultListTable = useMemo(() => {
    if (isMarkSet) {
      return (
        <VirtualTableComponent
          height={"60vh"}
          headers={[
            "SN.",
            "Roll no.",
            "Student",
            ...[
              haveTh ? `Theory [FM:${thFullMarks}]  [PM=${thPassMarks}]` : "",
            ],
            ...[
              havePr
                ? `Practical [FM:${prFullMarks}]  [PM=${prPassMarks}]`
                : "",
            ],
            ...[haveCAS ? `CAS [FM:${casFullMarks}] [PM=${casPassMarks}]` : ""],
          ]}
          totalCount={values?.marks.length}
          itemContent={(index) => {
            const student = values?.marks?.[index];
            if (!student) return null;

            return (
              <>
                <td>{index + 1}.</td>
                <td className={"w-[100px]"}>{student?.roll_no || "-"}</td>
                <td>
                  <UserTableProfile
                    user_id={student?.id}
                    configuration={{
                      show_role: true,
                    }}
                    details={{
                      firstName: student?.first_name,
                      middleName: student?.middle_name,
                      lastName: student?.last_name,
                      profile: student?.image,
                      role: student?.registration_no,
                    }}
                  />
                </td>

                {haveTh ? (
                  <td className={"w-[100px]"}>
                    <MyTextField
                      maxNumber={thFullMarks}
                      disabled={!haveTh}
                      type={"number"}
                      inputSize={"sm"}
                      placeholder={"00.00"}
                      name={`marks.${index}.obtained_marks.th`}
                    />
                  </td>
                ) : (
                  <></>
                )}
                {havePr ? (
                  <td className={"w-[100px]"}>
                    <MyTextField
                      disabled={!haveTh}
                      maxNumber={prFullMarks}
                      type={"number"}
                      inputSize={"sm"}
                      placeholder={"00.00"}
                      name={`marks.${index}.obtained_marks.pr`}
                    />
                  </td>
                ) : (
                  <></>
                )}
                {haveCAS ? (
                  <td className={"w-[150px]"}>
                    <MyTextField
                      disabled={!haveTh}
                      maxNumber={casFullMarks}
                      type={"number"}
                      inputSize={"sm"}
                      placeholder={"00.00"}
                      name={`marks.${index}.obtained_marks.cas`}
                    />
                  </td>
                ) : (
                  <></>
                )}
              </>
            );
          }}
        />
      );
    }
    return <></>;
  }, [isMarkSet, havePr, haveTh, haveCAS]);

  return (
    <div
      className={"grid  gap-2 h-full"}
      style={{
        gridTemplateColumns: "220px 1fr",
      }}
    >
      <div className={" h-full bg-white p-2 shadow-sm"}>
        <SelectGradeExamComponent
          examOptions={gradeExamOptions}
          subjectOptions={subjectOptions}
        />
      </div>
      {values?.subject_id ? (
        <div className={"flex flex-col gap-4  bg-white p-4 rounded-md"}>
          <div className={"flex items-center justify-between"}>
            <div className={"font-displaySemiBold text-[16px]"}>
              '{subjectOptionsObject?.[values?.subject_id]?.name}' Subject Marks
            </div>
          </div>

          {showLists ? (
            <>
              {ResultListTable}
              <FormSubmitButtonsComponent
                haveCancelButton={false}
                submitButton={{
                  title: "Save",
                }}
                cancelButton={{ disable: true }}
              />
            </>
          ) : (
            <div className={"text-center text-[14px] text-gray-500"}>
              No students record found
            </div>
          )}
        </div>
      ) : (
        <div></div>
      )}
    </div>
  );
}

const SelectGradeExamComponent = ({
  examOptions,
  subjectOptions,
}: {
  examOptions: GradeExamInterface[];
  subjectOptions: SelectOptionInterface[];
}) => {
  const { values, setFieldValue } = useFormikContext<ResultFormikInterface>();
  const {
    optionObjects: { subjectOptionsObject, examOptionsObject },
  } = useContext(OptionContext);

  return (
    <div className={"flex flex-col gap-2 bg-white"}>
      <GradeGroupForm showLabel inputSize={"sm"} />
      <MySelectField
        inputSize={"sm"}
        isRequired
        option={{
          selectOptions: decodeGradeExamOptionsHandler(
            examOptions,
            examOptionsObject,
            true,
          ),
          callbackHandler(value) {
            setFieldValue("subject_id", "");
          },
        }}
        disabled={!values?.year_id || !values?.grade_id}
        label={"Exam"}
        name={"exam_id"}
      />
      <>
        {values?.exam_id ? (
          <>
            <span className={"font-displaySemiBold text-[14px]"}>Subjects</span>
            <div>
              {subjectOptions?.map((subject, key) => {
                const isSelected = subject?.value === values?.subject_id;
                return (
                  <div
                    key={key}
                    className={`cursor-pointer p-2 ${
                      isSelected ? "bg-blue-500 text-white" : "bg-gray-50 "
                    } hover:bg-blue-500 hover:text-white text-[14px] border-b-[1px]`}
                    onClick={() => setFieldValue("subject_id", subject?.value)}
                  >
                    {subject?.label}
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <></>
        )}
      </>
    </div>
  );
};

export default ResultForm;
