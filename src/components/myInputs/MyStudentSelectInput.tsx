import React, { useContext, useEffect, useMemo, useState } from "react";
import { IconTypeEnum, StudentInterface } from "interfaces";
import {
  BoxModal,
  DisplayImageComponent,
  MyButton,
  MyTextField,
} from "components";
import * as yup from "yup";
import { Form, Formik, useFormikContext } from "formik";
import { GradeGroupForm } from "contents";
import { useOptionHook } from "hooks";
import {
  getFullNameHandler,
  getIconHelper,
  GradeGroupFormik,
  searchArrayObjectHandler,
} from "utils";
import { OptionContext } from "context";

interface propsInterface {
  value: string | string[];
  label: string;
  isRequired: boolean;
  onChangeCallback?(value: string | string[]): any;
  errorMessage?: string;
  forceShowErrorMessage?: string;
}

function MyStudentSelectInput({
  onChangeCallback,
  value,
  label,
  isRequired,
  forceShowErrorMessage,
  errorMessage,
}: propsInterface) {
  const [isOpen, setOpen] = useState(false);
  const [isFocused, setFocused] = useState(false);
  const {
    optionObjects: { studentOptionsObject },
  } = useContext(OptionContext);
  const DownIcon = getIconHelper(IconTypeEnum.DOWN);

  const isMultipleValue = Array.isArray(value);

  const onSelectHandler = (value: StudentInterface) => {};

  useEffect(() => {}, []);

  return (
    <>
      <Formik
        initialValues={{
          ...GradeGroupFormik.initialValue(),
          search_text: "",
          selected_student: [],
        }}
        validationSchema={yup.object().shape({
          grade_id: yup.string().required("Grade is required"),
        })}
        onSubmit={(values) => {
          if (typeof onChangeCallback == "function") {
            onChangeCallback(
              isMultipleValue
                ? values?.selected_student
                : values?.selected_student?.[0] || "",
            );
          }
        }}
      >
        {({ values }) => {
          const showError = (() => {
            return (
              (isRequired && isFocused && !values?.selected_student?.length) ||
              forceShowErrorMessage
            );
          })();
          return (
            <Form className={"overflow-y-scroll hideScroll"}>
              <div onClick={() => setOpen(true)} className={"input_container"}>
                <span className={"input_label"}>
                  {label}{" "}
                  {isRequired && <span className={"text-red-500"}>*</span>}
                </span>
                <button
                  onFocus={() => {
                    setFocused(true);
                  }}
                  type={"button"}
                  className={`w-full flex items-center justify-between input_style rounded-md ${
                    showError ? "border-red-500" : "border-gray-200"
                  }  border-2 text-[16px] min-h-[40px]`}
                >
                  <div
                    className={
                      "flex items-center gap-2 max-w-[90%] overflow-scroll hideScroll"
                    }
                  >
                    {values?.selected_student?.length > 0 ? (
                      values?.selected_student?.map((e: string, key) => {
                        return (
                          <div
                            key={key}
                            className={`flex items-center gap-2 whitespace-nowrap ${
                              isMultipleValue && "bg-gray-200 px-2"
                            }`}
                          >
                            {getFullNameHandler(studentOptionsObject?.[e])}
                          </div>
                        );
                      })
                    ) : (
                      <span className={"text-gray-300"}>Select student</span>
                    )}
                  </div>

                  <DownIcon className={"text-gray-300"} />
                </button>
                {showError && (
                  <span className={"input_textError"}>
                    *{" "}
                    {forceShowErrorMessage ||
                      errorMessage ||
                      "Student is required"}
                  </span>
                )}
              </div>
              {isOpen && (
                <BoxModal
                  title={"Students"}
                  closeHandler={() => setOpen(false)}
                  width={"500px"}
                  CloseContent={
                    <MyButton
                      size={"sm"}
                      name={"Done"}
                      colorType={"blue"}
                      onClick={() => setOpen(false)}
                    />
                  }
                >
                  <div className={"flex flex-col gap-4"}>
                    <div className={"grid grid-cols-3 gap-2 items-start"}>
                      <GradeGroupForm showLabel={true} inputSize={"sm"} />
                    </div>
                    <StudentListComponent selectMultiple={isMultipleValue} />
                  </div>
                </BoxModal>
              )}
            </Form>
          );
        }}
      </Formik>
    </>
  );
}

const StudentListComponent = ({
  selectMultiple,
}: {
  selectMultiple: boolean;
}) => {
  const { values, setFieldValue, submitForm } = useFormikContext<any>();
  const {
    optionObjects: { studentOptionsObject },
    handlers: { getStudentDetailsHandler },
  } = useContext(OptionContext);
  const { students } = useOptionHook({
    ...values,
    fetchGradeStudent: true,
  });
  const CloseIcon = getIconHelper(IconTypeEnum.CLOSE);
  const filteredStudents = useMemo(() => {
    let tempStudents = students;
    if (values?.search_text) {
      tempStudents = searchArrayObjectHandler(
        tempStudents,
        values?.search_text,
      );
    }
    return tempStudents;
  }, [values?.search_text, students, values?.grade_id]);
  const onSelectStudent = async (student_id: string) => {
    let tempStudents = [...values?.selected_student];
    let index = tempStudents?.findIndex((e) => e == student_id);
    if (index > -1) {
      tempStudents?.splice(index, 1);
    } else {
      if (selectMultiple) {
        tempStudents.push(student_id);
      } else {
        tempStudents = [student_id];
      }
    }
    await setFieldValue("selected_student", tempStudents);
    await submitForm();
  };

  useEffect(() => {
    getStudentDetailsHandler({
      students: students,
    });
  }, [students]);

  useEffect(() => {
    (async () => {
      if (values?.selected_student?.length > 0) {
        await Promise.all(
          values?.selected_student?.map((e: string) => {
            return getStudentDetailsHandler({
              id: e,
            });
          }),
        );
      }
    })();
  }, [values?.selected_student]);

  return (
    <>
      {values?.selected_student?.length > 0 && (
        <div className={"flex flex-col gap-2"}>
          <span className={"text-[14px] font-displaySemiBold"}>
            Selected Student
          </span>
          <div className={"flex flex-wrap gap-2"}>
            {values?.selected_student?.map((e: string, key: number) => {
              let studentDetails = studentOptionsObject?.[e];
              return (
                <button
                  type={"button"}
                  key={key}
                  className={
                    "flex items-center justify-between gap-2 bg-gray-100 p-1 rounded-sm"
                  }
                >
                  <div className={"flex items-center gap-1"}>
                    <DisplayImageComponent
                      customStyle={"w-[23px] h-[23px] text-[10px]"}
                      imagePath={studentDetails?.image}
                      name={studentDetails?.first_name}
                    />
                    <div className={"flex flex-col items-start"}>
                      <span className={"text-[12px]"}>
                        {getFullNameHandler(studentDetails)}{" "}
                        {studentDetails?.roll_no
                          ? `(${studentDetails?.roll_no})`
                          : ""}
                      </span>
                    </div>
                  </div>
                  <div className={"text-[25px]"}>
                    <CloseIcon
                      onClick={() => onSelectStudent(e)}
                      className={"cursor-pointer text-gray-500"}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
      <div
        className={"flex flex-col gap-1 h-full overflow-y-scroll hideScroll"}
      >
        <div className={"font-displaySemiBold text-[14px]"}>Students</div>
        <MyTextField
          name={"search_text"}
          inputSize={"sm"}
          placeholder={"Search by name, roll no."}
        />
        <div className={"overflow-y-scroll max-h-[250px]"}>
          {filteredStudents?.length < 1 && (
            <div className={"text-center mt-5 text-gray-500 text-[14px]"}>
              No Students
            </div>
          )}
          {filteredStudents?.map((e, key) => {
            const isSelected = values?.selected_student?.some(
              (_e: string) => _e == e?.id,
            );
            return (
              <button
                type={"button"}
                onClick={() => onSelectStudent(e?.id)}
                key={key}
                className={`flex items-center w-full select-none cursor-pointer gap-2 p-2 border-b-[1px]  ${
                  isSelected ? "bg-blue-200" : "hover:bg-gray-50"
                }`}
              >
                <DisplayImageComponent
                  customStyle={"w-[25px] h-[25px] text-[12px]"}
                  imagePath={e?.image}
                  name={e?.first_name}
                />
                <div className={"flex flex-col items-start"}>
                  <span className={"text-[12px]"}>
                    {getFullNameHandler(e)}{" "}
                    {e?.roll_no ? `(${e?.roll_no})` : ""}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default MyStudentSelectInput;
