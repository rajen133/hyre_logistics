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
    name: yup.string().required("Name is required"),
    code: yup.string().required("Code is required"),
  }),
};

export const AssignSectionFormikValue = {
  initialValues: (values?: GradeInterface) => {
    return {
      sections: values?.sections?.map((e) => e?.id),
    };
  },
};
