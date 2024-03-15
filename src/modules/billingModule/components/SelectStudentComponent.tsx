import React, { useMemo } from "react";
import { GradeGroupFieldInterface, StudentInterface } from "interfaces";
import { Form, Formik, useFormikContext } from "formik";
import { GradeGroupForm } from "contents";
import { useOptionHook } from "hooks";
import {
  getFullNameHandler,
  GradeGroupFormik,
  searchArrayObjectHandler,
} from "utils";
import * as yup from "yup";
import { DisplayImageComponent, MyTextField } from "components";
interface propsInterface {
  onStudentSelectHandler?(
    student_id: string,
    grade_details?: Partial<GradeGroupFieldInterface>,
    selectedStudentDetails?: StudentInterface,
  ): any;
}
interface selectStudentFormInterface extends GradeGroupFieldInterface {
  search_text: string;
  selected_student: string;
}
function SelectStudentComponent(props: propsInterface) {
  return (
    <Formik
      initialValues={{}}
      validationSchema={yup.object().shape({
        grade_id: yup.string().required("Grade is required"),
      })}
      onSubmit={() => {}}
    >
      <Form
        className={
          "flex flex-col gap-2 px-2 py-1 h-full overflow-y-scroll hideScroll"
        }
      >
        <GradeGroupForm showLabel={true} inputSize={"sm"} />
        <StudentListComponent
          onStudentSelectHandler={props?.onStudentSelectHandler}
        />
      </Form>
    </Formik>
  );
}
const StudentListComponent = (props: propsInterface) => {
  const { values, setFieldValue } =
    useFormikContext<selectStudentFormInterface>();
  const { students } = useOptionHook({
    ...values,
    fetchGradeStudent: true,
  });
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
    await setFieldValue("selected_student", student_id);
    if (typeof props?.onStudentSelectHandler === "function") {
      props?.onStudentSelectHandler(
        student_id,
        {
          level_id: values?.level_id,
          stream_id: values?.stream_id,
          year_id: values?.year_id,
          grade_id: values?.grade_id,
          section_id: values?.section_id,
        },
        students?.find((e) => e?.id == student_id),
      );
    }
  };
  return (
    <div className={"flex flex-col gap-1 h-full overflow-y-scroll hideScroll"}>
      <div className={"font-displaySemiBold text-[14px]"}>Students</div>
      <MyTextField
        name={"search_text"}
        inputSize={"sm"}
        placeholder={"Search by name, roll no."}
      />
      <div className={"overflow-y-scroll"}>
        {filteredStudents?.length < 1 && (
          <div className={"text-center mt-5 text-gray-500 text-[14px]"}>
            No Students
          </div>
        )}
        {filteredStudents?.map((e, key) => {
          const isSelected = values?.selected_student == e?.id;
          return (
            <div
              onClick={() => onSelectStudent(e?.id)}
              key={key}
              className={`flex items-center cursor-pointer gap-2 p-2 border-b-[1px]  ${
                isSelected ? "bg-gray-100" : "hover:bg-gray-50"
              }`}
            >
              <DisplayImageComponent
                customStyle={"w-[25px] h-[25px] text-[12px]"}
                imagePath={e?.image}
                name={e?.first_name}
              />
              <div className={"flex flex-col items-start"}>
                <span className={"text-[12px]"}>
                  {getFullNameHandler(e)} {e?.roll_no ? `(${e?.roll_no})` : ""}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SelectStudentComponent;
