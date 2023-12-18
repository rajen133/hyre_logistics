import { ResultsInterface } from "interfaces";
import * as yup from "yup";

export const ResultFormikValue = {
  marksValues: (values: Partial<ResultsInterface>) => {
    return {
      student_id: values?.student_id,
      subjects:
        values?.subjects?.map((e) => {
          return {
            subject_id: e?.subject_id || "",
            obtained_marks: {
              th: e?.obtained_marks?.th,
              pr: e?.obtained_marks?.pr,
              cas: e?.obtained_marks?.cas,
            },
          };
        }) || [],
    };
  },
  initialValues: (values) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      year_id: "",
      grade_id: "",
      section_id: "",
      subject_id: [],
      exam_id: "",
      marks: [],
      haveTheoryMarks: true,
      havePracticalMarks: true,
    };
  },
  validationSchema: yup.object().shape({
    year_id: yup.string().required("Year is required"),
    grade_id: yup.string().required("Grade is required"),
    exam_id: yup.string().required("Exam is required"),
    marks: yup.array().of(
      yup.object().shape({
        student_id: yup.string().required("Exam is required"),
        subjects: yup.array().of(
          yup.object().shape({
            subject_id: yup.string().required("Subject is required"),
            obtained_marks: yup.object().shape({
              th: yup.number(),
              pr: yup.number(),
              cas: yup.number(),
            }),
          })
        ),
      })
    ),
  }),
};
