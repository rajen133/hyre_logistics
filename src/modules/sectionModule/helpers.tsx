import { SectionInterface } from "interfaces";
import * as yup from "yup";

export const SectionFormikValue = {
  initialValues: (values?: SectionInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
  }),
};

export const AssignGradeFormikValue = {
  initialValues: (values?: SectionInterface) => {
    return {
      grades: values?.grades?.map((e) => e?.id),
    };
  },
};
