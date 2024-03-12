import { FeeCategoryInterface, GradeFeeInterface } from "interfaces";
import * as yup from "yup";
import { GradeFeeFormInterface } from "./interfaces";
import { GradeGroupFormik } from "utils";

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

export const GradeFeeFormikValue = {
  gradeFeeValues: (values?: GradeFeeInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      fee_category_id: values?.fee_category_id,
      amount: values?.amount,
    };
  },
  initialValues: (values?: Partial<GradeFeeFormInterface>) => {
    return {
      ...GradeGroupFormik.initialValue(values),
      fees:
        values?.fees?.length > 0
          ? values?.fees?.map((e) => GradeFeeFormikValue.gradeFeeValues(e))
          : [GradeFeeFormikValue.gradeFeeValues()],
    };
  },
  validationSchema: yup.object().shape({
    fees: yup.array().of(
      yup.object().shape({
        fee_category_id: yup.string().required("Fee category is required"),
        amount: yup
          .number()
          .min(0, "Must be greater than 0")
          .required("Amount is required"),
      }),
    ),
  }),
};
