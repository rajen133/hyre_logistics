import { GradeExamInterface } from "interfaces";
import * as yup from "yup";

export const GradeExamFormikValue = {
  initialValues: (values?: GradeExamInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      exam_id: values?.exam_id,
      grade_id: values?.grade_id,
      year_id: values?.year_id,
      isSameTime: 0,
      isUpdateSubject: 0,
      details: values?.details?.map((e) => {
        return {
          subject_id: e?.subject_id,
          code: e?.code,
          date: e?.date,
          start_time: e?.start_time,
          end_time: e?.end_time,
          credit_hour: {
            th_credit_hour: e?.credit_hour?.th_credit_hour,
            pr_credit_hour: e?.credit_hour?.pr_credit_hour,
          },
          pass_marks: {
            th_pass_marks: e?.pass_marks?.th_pass_marks,
            pr_pass_marks: e?.pass_marks?.pr_pass_marks,
          },
          full_marks: {
            th_full_marks: e?.full_marks?.th_full_marks,
            pr_full_marks: e?.full_marks?.pr_full_marks,
          },
        };
      }),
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
        credit_hour: yup.object().shape({
          th_credit_hour: yup.string().required(" "),
          pr_credit_hour: yup.string().required(" "),
        }),
        pass_marks: yup.object().shape({
          th_pass_marks: yup.string().required(" "),
          pr_pass_marks: yup.string().required(" "),
        }),
        full_marks: yup.object().shape({
          th_full_marks: yup.string().required(" "),
          pr_full_marks: yup.string().required(" "),
        }),
      })
    ),
  }),
};
