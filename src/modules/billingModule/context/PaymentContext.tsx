import React, { createContext, useContext } from "react";

import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import {
  FiscalMonthEnum,
  GradeGroupFormFieldInterface,
  HandlerCallbackInterface,
  PaymentInterface,
} from "interfaces";
import { InvoiceAlongWithPaymentInterface } from "../interfaces";
import { useConfirmHook } from "hooks";
import { string } from "yup";

interface ContextInterface {
  getInvoiceAlongWithPaymentHandler(
    year_id: string,
    student_id: string,
    months: FiscalMonthEnum[],
    gradeDetails: Partial<GradeGroupFormFieldInterface>,
  ): Promise<InvoiceAlongWithPaymentInterface[]>;
  getInvoicePaymentHandler(invoiceId: string): Promise<PaymentInterface[]>;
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
  async getInvoicePaymentHandler(invoiceId: string) {
    return [];
  },
  paymentHandler(value, callback) {},
});

const DataContextProvider = ({ children }) => {
  const { postApi, getApi } = Api();
  const { confirm } = useConfirmHook();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);

  const getInvoicePaymentHandler = async (invoice_id: string) => {
    try {
      let payments = await getApi(apiUrl.payment.get_list, {
        invoice_no: invoice_id,
      });
      return payments?.data;
    } catch (err) {
      setErrorState(true, err?.message);
      return [];
    }
  };
  const getInvoiceAlongWithPaymentHandler = async (
    f_year_id: string,
    student_id: string,
    months: FiscalMonthEnum[],
    gradeDetails: GradeGroupFormFieldInterface,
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
    getInvoicePaymentHandler,
  };

  return (
    <PaymentContext.Provider value={contextValues}>
      {children}
    </PaymentContext.Provider>
  );
};

export default DataContextProvider;
