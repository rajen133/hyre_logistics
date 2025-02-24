import { ExpensesInterface, ExpensesItemInterface } from "interfaces";
import * as yup from "yup";

export const ExpensesFormik = {
  itemsValues: (values?: Partial<ExpensesItemInterface>) => {
    return {
      topic: values?.topic,
      amount: values?.amount,
    };
  },
  initialValues: (values?: Partial<ExpensesInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      year_id: values?.year_id,
      month: values?.month,
      expense:
        values?.expense?.length > 0
          ? values?.expense?.map((e) => ExpensesFormik.itemsValues(e))
          : [ExpensesFormik.itemsValues()],
    };
  },
  validationSchema: yup.object().shape({
    year_id: yup.string().required(" "),
    month: yup.string().required(" "),
    expense: yup.array().of(
      yup.object().shape({
        topic: yup.string().required(" "),
        amount: yup.number().min(0, " ").typeError(" ").required(" "),
      }),
    ),
  }),
};
