import React, { useContext, useEffect, useState } from "react";

import { PageTemplate } from "templates";
import { GradeGroupForm } from "contents";
import {
  FormSubmitButtonsComponent,
  MyButton,
  MyCheckInput,
  MyTextField,
  TableComponent,
} from "components";
import {
  Form,
  Formik,
  FormikHelpers,
  FormikValues,
  useFormikContext,
} from "formik";
import { StudentInterface } from "interfaces";

import { StudentContext } from "../context";
import {
  AssignStudentRollFormikValues,
  generateRollNumberHandler,
} from "../helpers";
import { AssignStudentDetailsFormInterface } from "../interfaces";
import { AssignRollNumberTableColumns } from "../components";

function AssignStudentRollNumberPage() {
  const [isLoading, setLoading] = useState(false);
  const {
    handlers: { getStudentsHandler, assignRollNumberHandler },
  } = useContext(StudentContext);
  const TableColumns = AssignRollNumberTableColumns();
  const onSubmitHandler = async (
    values,
    formikHelpers: FormikHelpers<AssignStudentDetailsFormInterface>
  ) => {
    setLoading(true);
    let students = await getStudentsHandler({
      year_id: values?.year_id,
      grade_id: values?.grade_id,
      section_id: values?.section_id,
      stream_id: values?.stream_id,
      level_id: values?.level_id,
    });
    let studentPayload = students
      ?.sort((a, b) => a?.first_name?.localeCompare(b?.first_name))
      ?.map((e) => AssignStudentRollFormikValues.studentFieldInitialValues(e));
    await formikHelpers.setFieldValue("students", studentPayload);
    setLoading(false);
  };
  const assignRollNumberSubmitHandler = (
    values: AssignStudentDetailsFormInterface
  ) => {
    let payload = [];
    values?.students?.forEach((e) => {
      if (!e?.roll_no) return;
      payload.push({
        student_id: e?.id,
        roll_id: e?.roll_no,
        year_id: values?.year_id,
        grade_id: values?.grade_id,
        level_id: values?.level_id,
        stream_id: values?.stream_id,
        section_id: values?.section_id,
      });
    });
    assignRollNumberHandler(
      { data: payload },
      {
        onSuccess(payload) {},
      }
    );
  };
  return (
    <PageTemplate title={"Assign Roll Number"}>
      <Formik
        initialValues={AssignStudentRollFormikValues.initialValues()}
        validationSchema={AssignStudentRollFormikValues.validationSchema}
        onSubmit={onSubmitHandler}
      >
        {({ values }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <div className={"flex flex-col gap-2"}>
                <div className={"grid grid-cols-6 items-start gap-2 "}>
                  <GradeGroupForm showLabel />
                  {values?.autoGenerateRollNo ? (
                    <MyTextField
                      label={"Prefix"}
                      name={"prefix"}
                      placeholder={"eg: CA"}
                    />
                  ) : (
                    <></>
                  )}
                </div>
                <div className={"flex items-center justify-between"}>
                  <MyCheckInput
                    name={"autoGenerateRollNo"}
                    label={"Auto generate roll no."}
                  />
                  <MyButton
                    colorType={"blue"}
                    name={"Filter"}
                    type={"submit"}
                  />
                </div>
              </div>
              {isLoading && (
                <div className={"text-center text-gray-500 text-[14px]"}>
                  Loading..
                </div>
              )}
              {!isLoading && values?.students?.length > 0 && (
                <>
                  <FormChangeListener />
                  <TableComponent
                    column={TableColumns}
                    dataSource={values?.students}
                  />
                  <FormSubmitButtonsComponent
                    submitButton={{
                      type: "button",
                      handler() {
                        assignRollNumberSubmitHandler(values);
                      },
                    }}
                  />
                </>
              )}
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}
function FormChangeListener() {
  const { values, setFieldValue } =
    useFormikContext<AssignStudentDetailsFormInterface>();
  useEffect(() => {
    if (values?.autoGenerateRollNo && values?.students?.length > 0) {
      let tempStudents: StudentInterface[] = [...values?.students];
      tempStudents = tempStudents?.map((e, key) => {
        const newRollNumber = generateRollNumberHandler(
          1,
          tempStudents?.length,
          key + 1,
          values?.prefix || null
        );
        return {
          ...e,
          roll_no: newRollNumber,
        };
      });
      setFieldValue("students", tempStudents || []);
    }
  }, [values?.autoGenerateRollNo, values?.prefix]);
  return <></>;
}

export default AssignStudentRollNumberPage;
