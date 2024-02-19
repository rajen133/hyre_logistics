import { GradeExamDetailsInterface, GradeExamInterface } from "interfaces";
import * as yup from "yup";
import { GradeGroupFormik } from "utils";

export const GradeExamFormikValue = {
  rowInitialValues: (e?: GradeExamDetailsInterface) => {
    return {
      subject_id: e?.subject_id,
      date: e?.date || "",
      start_time: e?.start_time,
      end_time: e?.end_time,
      code: {
        th: e?.code?.th,
        pr: e?.code?.pr,
        cas: e?.code?.cas,
      },
      credit_hour: {
        th: e?.credit_hour?.th,
        pr: e?.credit_hour?.pr,
        cas: e?.credit_hour?.cas,
      },
      pass_marks: {
        th: e?.pass_marks?.th,
        pr: e?.pass_marks?.pr,
        cas: e?.pass_marks?.cas,
      },
      full_marks: {
        th: e?.full_marks?.th,
        pr: e?.full_marks?.pr,
        cas: e?.full_marks?.cas,
      },
    };
  },
  initialValues: (values?: GradeExamInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      ...GradeGroupFormik.initialValue(values),
      exam_id: values?.exam_id,
      isSameTime: 0,
      isUpdateSubject: 0,
      details: values?.details?.map((e) =>
        GradeExamFormikValue?.rowInitialValues(e)
      ),
    };
  },
  validationSchema: yup.object().shape({
    exam_id: yup.string().required("Exam is required"),
    grade_id: yup.string().required("Grade is required"),
    year_id: yup.string().required("Year is required"),
    details: yup.array().of(
      yup.object().shape({
        subject_id: yup.string().required(" "),
        date: yup.string().required(" "),
        start_time: yup.string().required(" "),
        end_time: yup.string().required(" "),
      })
    ),
  }),
};
