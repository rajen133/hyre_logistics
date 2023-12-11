import { ResultsInterface } from "interfaces";
import * as yup from "yup";

export const ResultFormikValue = {
  marksValues: (values: Partial<ResultsInterface>) => {
    return {
      student_id: values?.student_id,
      subject_id: values?.subject_id,
      obtained_marks: {
        th: values?.obtained_marks?.th,
        pr: values?.obtained_marks?.pr,
        cas: values?.obtained_marks?.cas,
      },
    };
  },
  initialValues: (values) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      year_id: "",
      grade_id: "",
      section_id: "",
      subject_id: "",
      exam_id: "",
      marks_category: "",
      marks: [],
    };
  },
  validationSchema: yup.object().shape({
    year_id: yup.string().required("Year is required"),
    grade_id: yup.string().required("Grade is required"),
    exam_id: yup.string().required("Exam is required"),
    marks: yup.array().of(
      yup.object().shape({
        obtained_marks: yup.object().shape({
          th: yup.number().required(""),
          pr: yup.number().required(""),
          cas: yup.number().required(""),
        }),
      })
    ),
  }),
};
