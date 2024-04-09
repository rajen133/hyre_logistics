import React, { createContext, useContext } from "react";

import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import {
  FiscalMonthEnum,
  GradeGroupFieldInterface,
  HandlerCallbackInterface,
  PaymentInterface,
} from "interfaces";
import { InvoiceAlongWithPaymentInterface } from "../interfaces";
import useConfirm from "../../../hooks/useConfirmHook";

interface ContextInterface {
  getInvoiceAlongWithPaymentHandler(
    f_year_id: string,
    student_id: string,
    months: FiscalMonthEnum[],
    gradeDetails: Partial<GradeGroupFieldInterface>,
  ): Promise<InvoiceAlongWithPaymentInterface[]>;
  paymentHandler(values: any, callback: HandlerCallbackInterface): any;
}

export const PaymentContext = createContext<ContextInterface>({
  async getInvoiceAlongWithPaymentHandler(
    f_year_id,
    student_id,
    months,
    gradeDetails,
  ) {
    return [];
  },
  paymentHandler(value, callback) {},
});

const DataContextProvider = ({ children }) => {
  const { postApi, getApi } = Api();
  const { confirm } = useConfirm();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);

  const getInvoiceAlongWithPaymentHandler = async (
    f_year_id: string,
    student_id: string,
    months: FiscalMonthEnum[],
    gradeDetails: GradeGroupFieldInterface,
  ) => {
    try {
      let payments = await getApi(apiUrl.payment.get_list, {
        year: f_year_id,
        students: student_id,
        months: months?.map((e) => String(e))?.join(","),
      });
      const invoice = await getApi(apiUrl.grade_invoice.get_lists, {
        year_id: gradeDetails?.year_id,
        students: student_id,
        months: months?.map((e) => String(e))?.join(","),
      });
      const invoiceList: InvoiceAlongWithPaymentInterface[] = [
        ...invoice?.data,
      ];
      const paymentList: PaymentInterface[] = [...payments?.data];

      invoiceList?.map((invoice) => {
        if (!invoice?.payments) {
          invoice.payments = [];
        }
        invoice.payments = paymentList?.filter(
          (payment) => payment?.invoice_no == invoice?.id,
        );
      });

      return invoiceList;
    } catch (err) {
      setErrorState(true, err?.message);
      return [];
    }
  };
  const paymentHandler = async (
    values: any,
    handler: HandlerCallbackInterface,
  ) => {
    try {
      const isConfirm = await confirm("Are you sure?");
      if (!isConfirm) return;
      setLoadingState(true);
      const res: any = await postApi(apiUrl.payment.post_take_payment, values);
      if (typeof handler?.onSuccess === "function") {
        handler?.onSuccess(res?.data);
      }
      setSuccessState(true, res?.message || "Payment recorded successfully");
    } catch (err) {
      setErrorState(true, err?.message);
    } finally {
      setLoadingState(false);
    }
  };
  const contextValues = {
    getInvoiceAlongWithPaymentHandler,
    paymentHandler,
  };

  return (
    <PaymentContext.Provider value={contextValues}>
      {children}
    </PaymentContext.Provider>
  );
};

export default DataContextProvider;
