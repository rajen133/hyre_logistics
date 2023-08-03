import { GradeInterface } from "interfaces";
import * as yup from "yup";

export const GradeFormikValue = {
  initialValues: (values?: GradeInterface) => {
    return {
      name: values?.name || "",
      code: values?.code || "",
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("required"),
    code: yup.string().required("required"),
  }),
};
