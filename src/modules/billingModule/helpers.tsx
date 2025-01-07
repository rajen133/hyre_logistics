import {
  DiscountAmountTypeEnum,
  BillSettingInterface,
  BillSettingScopeEnum,
  BillSettingTypeEnum,
  DepositInterface,
  DepositTypeEnum,
  FeeCategoryInterface,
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
      amount: values?.total,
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
      discount_type: values?.discount_type || DiscountAmountTypeEnum.AMOUNT,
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
export const BillSettingFormik = {
  initialValues: (values?: Partial<BillSettingInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      ...GradeGroupFormik.initialValue(values),
      type: values?.type || BillSettingTypeEnum.FINE,
      scope: values?.scope || BillSettingScopeEnum.ALL,
      setting: {
        base_fee: values?.setting?.base_fee,
        daily_fee: values?.setting?.daily_fee,
      },
    };
  },
  validationSchema: yup.object().shape({
    type: yup.string().required("Type is required"),
    year_id: yup.string().required("Year is required"),
    scope: yup.string().required("Scope is required"),
    grade_id: yup.string().when("scope", ([scope], schema) => {
      if (scope == BillSettingScopeEnum.GRADE)
        return schema.required("Grade is required");
      return schema;
    }),
    setting: yup.object().shape({
      base_fee: yup
        .number()
        .min(0, "Invalid base fee")
        .required("Base fee is required"),
      daily_fee: yup
        .number()
        .min(0, "Invalid daily fee")
        .required("Daily fee is required"),
    }),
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
        remarks: "",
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
export const DepositFormik = {
  initialValues: (values?: Partial<DepositInterface>) => {
    return {
      student_id: values?.student_id,
      type: values?.type || DepositTypeEnum.DEPOSIT,
      amount: values?.amount || "",
      deposited_by: values?.deposited_by || "",
      contact_no: values?.contact_no || "",
    };
  },
  validationSchema: yup.object().shape({
    student_id: yup.string().required("Student is required"),
    type: yup.string().required("Type is required"),
    deposited_by: yup.string().required("Deposited by is required"),
    contact_no: yup.string().required("Contact no. is required"),
    amount: yup
      .number()
      .typeError("Invalid amount")
      .min(0, "Invalid amount")
      .required("Amount is required"),
  }),
};

export const getInvoicePaymentAmountDetails = (
  invoice: InvoiceAlongWithPaymentInterface,
) => {
  const invoiceAmount = getInvoiceAmountSummary(invoice);
  return {
    paidAmount: invoice?.invoice?.total_paid_amount || 0,
    payableAmount: invoice?.invoice?.total_payable_amount || 0,
    invoiceAmount: invoiceAmount?.total_amount?.total || 0,
  };
};
