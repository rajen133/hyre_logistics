import { SubjectInterface } from "interfaces";
import * as yup from "yup";

export const SubjectFormikValue = {
  initialValues: (values?: Partial<SubjectInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      code: values?.code || "",
      priority: values?.priority,
      credit_hour: values?.credit_hour,
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
    code: yup.string().required("Code is required"),
    // priority: yup.number().min(0, "invalid").required("Priority is required"),
    credit_hour: yup
      .number()
      .min(0, "invalid")
      .required("Credit hour is required"),
  }),
};
