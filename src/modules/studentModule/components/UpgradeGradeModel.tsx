import React, { useContext, useState } from "react";
import { StudentContext } from "../context";
import { GradeGroupFormik } from "utils";
import { BoxModal, FormSubmitButtonsComponent, MyButton } from "components";
import { GradeGroupForm } from "contents";
import { Form, Formik } from "formik";
import * as Yup from "yup";

interface PropsInterface {
  selectedStudents: string[];
  query?: any;
}
function UpgradeGradeModel({ selectedStudents, query }: PropsInterface) {
  const [isOpen, setOpen] = useState(false);
  const {
    students,
    handlers: { assignRollNumberHandler, getStudentsHandler },
  } = useContext(StudentContext);

  const onSubmitHandler = (value: any) => {
    let payload = [];
    selectedStudents?.forEach((student) => {
      const studentDetails = students?.find((e) => e?.id == student);
      payload.push({
        student_id: student,
        registration_no: studentDetails?.registration_no,
        ...GradeGroupFormik.initialValue(value, true),
      });
    });
    assignRollNumberHandler(
      { data: payload },
      {
        onSuccess() {
          getStudentsHandler(query);
          setOpen(false);
        },
      },
    );
  };

  return (
    <>
      <MyButton
        isOutline
        name={"Upgrade Grade"}
        onClick={() => setOpen(true)}
        size={"sm"}
      />
      {isOpen && (
        <BoxModal title={"Upgrade Grade"} closeHandler={() => setOpen(false)}>
          <Formik
            initialValues={{
              ...GradeGroupFormik.initialValue(),
            }}
            validationSchema={Yup.object().shape({
              year_id: Yup.string().required("Year is required"),
              grade_id: Yup.string().required("Grade is required"),
            })}
            onSubmit={onSubmitHandler}
          >
            <Form className={"flex flex-col gap-4"}>
              <GradeGroupForm
                showLabel
                inputSize={"sm"}
                year={{ hide: false, isNotRequired: false }}
                grade={{ isNotRequired: false }}
              />
              <FormSubmitButtonsComponent
                cancelButton={{
                  handler() {
                    setOpen(false);
                  },
                }}
              />
            </Form>
          </Formik>
        </BoxModal>
      )}
    </>
  );
}

export default UpgradeGradeModel;
