import { FeeCategoryInterface } from "interfaces";
import * as yup from "yup";

export const FeeCategoryFormikValue = {
  initialValues: (values?: FeeCategoryInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      title: values?.title || "",
      is_recurring: values?.is_recurring || false,
    };
  },
  validationSchema: yup.object().shape({
    title: yup.string().required("Title is required"),
  }),
};
