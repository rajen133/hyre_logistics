import { YearInterface, YearTypeEnum } from "interfaces";
import * as yup from "yup";

export const YearFormikValue = {
  initialValues: (values?: YearInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      code: values?.code || "",
      year_type: values?.year_type || YearTypeEnum.ACADEMIC,
      ...(values?.grade_id ? { grade_id: values?.grade_id } : {}),
    };
  },
  validationSchema: yup.object().shape({
    name: yup
      .string()
      .max(20, "Name should be less than 21 character long")
      .required("Name is required"),
    code: yup
      .string()
      .max(20, "Code should be less than 21 character long")
      .required("Code is required"),
  }),
};
