import { ExamTypesInterface } from "interfaces";
import * as yup from "yup";

export const ExamTypeFormikValue = {
  initialValues: (values?: ExamTypesInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
  }),
};
