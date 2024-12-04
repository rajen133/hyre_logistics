import React, { memo, useContext, useEffect, useMemo } from "react";
import { useFormikContext } from "formik";
import { AssignOptionalSubjectFormInterface } from "../interfaces";
import { PageLinks } from "routes";
import {
  FormSubmitButtonsComponent,
  MyCheckInput,
  UserTableProfile,
  VirtualTableComponent,
} from "components";
import { useNavigate } from "react-router-dom";
import { decodeGradeSubjectOptionsHandler, GradeGroupFormik } from "utils";
import { OptionContext } from "context";
import { useOptionHook } from "hooks";
import { IconTypeEnum } from "interfaces";
import { StudentContext } from "../context";

const AssignOptionalSubjectForm = memo(() => {
  const navigate = useNavigate();
  const {
    optionObjects: { subjectOptionsObject },
  } = useContext(OptionContext);
  const {
    handlers: { getAssignedOptionalSubjectHandler },
  } = useContext(StudentContext);
  const { values, setFieldValue } =
    useFormikContext<AssignOptionalSubjectFormInterface>();
  const { gradeSubjectOptions, canSelectGradeRelated } = useOptionHook({
    ...GradeGroupFormik.initialValue(values),
    fetchGradeSubject: true,
  });
  const setAssignedSubjectsHandler = async () => {
    const studentDetails = await getAssignedOptionalSubjectHandler(
      GradeGroupFormik?.initialValue(values),
    );
    if (!studentDetails?.length) return;
    const newDetails = values?.students?.map((e) => {
      return {
        ...e,
        subjects:
          studentDetails?.find((_e) => _e?.student_id === e?.id)?.subjects ||
          [],
      };
    });

    await setFieldValue("students", newDetails);
  };
  useEffect(() => {
    (async () => {
      if (canSelectGradeRelated(true)) {
        await setAssignedSubjectsHandler();
      }
    })();
  }, [
    values?.grade_id,
    values?.section_id,
    values?.stream_id,
    values?.level_id,
  ]);
  const optionalSubjects = useMemo(() => {
    return decodeGradeSubjectOptionsHandler(
      gradeSubjectOptions?.filter((e) => e?.is_optional),
      subjectOptionsObject,
    );
  }, [gradeSubjectOptions, values?.year_id]);

  const students = useMemo(() => {
    return values?.students;
  }, [values?.students?.length]);
  const TableContent = useMemo(() => {
    return (
      <VirtualTableComponent
        height={400}
        headers={["SN.", "Student", ...optionalSubjects?.map((e) => e?.label)]}
        totalCount={students.length}
        itemContent={(index) => {
          const student = students[index];
          if (!student) return null;
          return (
            <>
              <td>{index + 1}.</td>
              <td className={"w-[200px]"}>
                <UserTableProfile
                  user_id={student?.id}
                  onClick={() =>
                    navigate(PageLinks.student.viewStudentDetails(student?.id))
                  }
                  details={{
                    firstName: student?.first_name,
                    middleName: student?.middle_name,
                    lastName: student?.last_name,
                    profile: student?.image,
                  }}
                />
              </td>
              {optionalSubjects?.map((e, key) => {
                return (
                  <td key={key}>
                    <div className={"flex justify-center"}>
                      <MyCheckInput
                        iconType={IconTypeEnum.CHECK}
                        defaultValue={e?.value}
                        name={`students.${index}.subjects`}
                      />
                    </div>
                  </td>
                );
              })}
            </>
          );
        }}
      />
    );
  }, [students, optionalSubjects]);
  if (!optionalSubjects?.length) {
    return (
      <div className={"text-center text-gray-500 text-[14px] mt-5"}>
        No optional subjects
      </div>
    );
  }

  return (
    <>
      <div className={"mt-2"}>{TableContent}</div>
      <FormSubmitButtonsComponent />
    </>
  );
});

export default AssignOptionalSubjectForm;
