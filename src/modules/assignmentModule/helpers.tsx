import { AssignmentInterface } from "interfaces";
import * as yup from "yup";

export const AssignmentFormikValues = {
  initialValues: (values?: AssignmentInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      year_id: values?.year_id,
      grade_id: values?.grade_id,
      section_id: values?.section_id,
      subject_id: values?.subject_id,
      title: values?.title,
      description: values?.description,
      due_date: values?.due_date,
      link: values?.link,
      submit_after_deadline: values?.submit_after_deadline || 0,
      is_compulsory: values?.is_compulsory || 0,
      point: values?.point,
      file: values?.file || [],
    };
  },
  validationSchema: yup.object().shape({
    year_id: yup.string().required("Year field is required"),
    grade_id: yup.string().required("Grade field is required"),
    section_id: yup.string(),
    subject_id: yup.string().required("Subject field is required"),
    title: yup.string().required("Title field is required"),
    description: yup.string(),
    due_date: yup.string().required("Due date field is required"),
    time: yup.string().required("Time field is required"),
    submit_after_deadline: yup.number(),
    is_compulsory: yup.number(),
    point: yup.number().min(0, "Invalid point"),
    file: yup.array().of(yup.string()),
  }),
};
