import { ExamInterface } from "interfaces";
import * as yup from "yup";

export const ExamFormikValue = {
  initialValues: (values?: ExamInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      exam_type_id: values?.exam_type_id,
      section_wise: values?.section_wise || 0,
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
    exam_type_id: yup.string().required("Exam Type is required"),
  }),
};
