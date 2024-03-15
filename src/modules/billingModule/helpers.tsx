import {
  BillDiscountTypeEnum,
  FeeCategoryInterface,
  FiscalMonthEnum,
  GradeFeeInterface,
  StudentBillDiscountInterface,
} from "interfaces";
import * as yup from "yup";
import {
  GradeFeeFormInterface,
  StudentDiscountFormInterface,
} from "./interfaces";
import { GradeGroupFormik } from "utils";

export const FeeCategoryFormikValue = {
  initialValues: (values?: FeeCategoryInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      title: values?.title || "",
      is_recurring: values?.is_recurring || false,
      is_taxable: values?.is_taxable || false,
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
      months: values?.months || [],
      is_recurring: values?.is_recurring || false,
      is_taxable: values?.is_taxable || false,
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
        months: yup.array().when("is_recurring", ([is_recurring], schema) => {
          if (!is_recurring) return schema.min(1, "Must have one month");
          return schema;
        }),
      }),
    ),
  }),
};

export const StudentDiscountFormik = {
  discountFee_rows: (values?: Partial<StudentBillDiscountInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      fee_category_id: values?.fee_category_id,
      student_id: values?.student_id,
      amount: values?.amount,
      discount_type: values?.discount_type,
      discount_mode: values?.discount_mode,
      month: values?.month,
      fee_amount: values?.fee_amount,
      discount: values?.discount,
    };
  },
  initialValues: (values?: Partial<StudentDiscountFormInterface>) => {
    return {
      months: values?.months || [],
      student_id: values?.student_id,
      discount_type: values?.discount_type || BillDiscountTypeEnum.AMOUNT,
      ...GradeGroupFormik.initialValue(values),
      discountable_fees: [],
    };
  },
  validationSchema: yup.object().shape({
    discountable_fees: yup.array().of(
      yup.object().shape({
        discount: yup.number().typeError(" ").min(0, " "),
      }),
    ),
  }),
};
