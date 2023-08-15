import { SectionInterface } from "interfaces";
import * as yup from "yup";

export const SectionFormikValue = {
  initialValues: (values?: SectionInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      code: values?.code || "",
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
    code: yup.string().required("Code required"),
  }),
};

export const AssignGradeFormikValue = {
  initialValues: (values?: SectionInterface) => {
    return {
      grades: values?.grades?.map((e) => e?.id),
    };
  },
};
