import { BankInterface } from "interfaces";
import * as yup from "yup";

export const BankFormikValue = {
  initialValues: (values?: BankInterface) => {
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
