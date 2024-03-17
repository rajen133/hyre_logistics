import {
  BillDiscountTypeEnum,
  FeeCategoryInterface,
  FiscalMonthEnum,
  GradeFeeInterface,
  PaymentInterface,
  PaymentMethodEnum,
  StudentBillDiscountInterface,
} from "interfaces";
import * as yup from "yup";
import {
  GradeFeeFormInterface,
  InvoiceAlongWithPaymentInterface,
  StudentDiscountFormInterface,
} from "./interfaces";
import { getInvoiceAmountSummary, GradeGroupFormik } from "utils";
import { useMemo } from "react";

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

export const InvoicePaymentFormik = {
  initialValues: (values?: Partial<PaymentInterface>) => {
    return {
      student_id: values?.student_id,
      ...GradeGroupFormik.initialValue(values),
      type: "cr",
      months: [],
      invoice_no: "",
      amount: 0,
      paid_by: {
        name: "",
        contact_number: "",
        payment_method: PaymentMethodEnum.CASH,
        bank_id: "",
        ref_number: "",
      },
    };
  },
  validationSchema: yup.object().shape({
    invoice_no: yup.string().required("Invoice is required"),
    amount: yup.number().typeError(" ").min(0, " ").required(" "),
    paid_by: yup.object().shape({
      name: yup.string().required(" "),
      contact_number: yup.string().required(" "),
      payment_method: yup.string().required(" "),
      bank_id: yup
        .string()
        .when("payment_method", ([payment_method], schema) => {
          if (payment_method == PaymentMethodEnum.BANK)
            return schema.required(" ");
          return schema;
        }),
      ref_number: yup
        .string()
        .when("payment_method", ([payment_method], schema) => {
          if (payment_method == PaymentMethodEnum.BANK)
            return schema.required(" ");
          return schema;
        }),
    }),
  }),
};

export const getInvoicePaymentAmountDetails = (
  invoice: InvoiceAlongWithPaymentInterface,
  feeCategoryOptionsObject: { [id: string]: FeeCategoryInterface },
) => {
  const invoiceAmount = getInvoiceAmountSummary(
    invoice,
    feeCategoryOptionsObject,
  );
  const paidAmount = (() => {
    let amount = 0;
    invoice?.payments?.forEach((e) => {
      amount += e?.amount;
    });
    return amount;
  })();
  const payableAmount = invoiceAmount?.total_amount?.amount - paidAmount;

  return {
    paidAmount,
    payableAmount,
    invoiceAmount: invoiceAmount?.total_amount?.amount,
  };
};
