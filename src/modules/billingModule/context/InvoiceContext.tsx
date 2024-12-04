import React, { createContext, useContext, useState } from "react";

import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import { useConfirmHook } from "hooks";
import {
  HandlerCallbackInterface,
  InvoiceInterface,
  ModuleDataContextInterface,
  PaymentInterface,
} from "interfaces";
import moment from "moment";

interface ContextInterface
  extends ModuleDataContextInterface<InvoiceInterface> {
  isPaymentLoading: boolean;
  paymentLists: PaymentInterface[];
  getPaymentHistoryHandler(query: any): any;
  generateInvoiceHandler(query: any): Promise<InvoiceInterface[]>;
  onPrintHandler(payload: any): any;
}

export const InvoiceContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  isLoading: false,
  lists: [],
  isPaymentLoading: false,
  details: undefined,
  paymentLists: [],
  getPaymentHistoryHandler(query: any) {},
  async generateInvoiceHandler(query: any) {
    return [];
  },
  onPrintHandler(payload) {},
  handlers: {
    getListsHandler(query) {},
    getDetailsHandler(itemId) {},
  },
});

const DataContextProvider = ({ children }) => {
  const { postApi, getApi, putApi, deleteApi } = Api();
  const { confirm } = useConfirmHook();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [lists, setLists] = useState([]);
  const [isPaymentLoading, setPaymentLoading] = useState(false);
  const [paymentLists, setPaymentLists] = useState([]);
  const [details, setDetails] = useState(null);
  async function generateInvoiceHandler(query) {
    try {
      const res = await postApi(apiUrl?.grade_invoice?.post_generate, {
        ...query,
      });
      return res?.data?.data;
    } catch (err) {
      setErrorState(true, err?.message || "Something went wrong");
      return [];
    } finally {
    }
  }
  const getPaymentHistoryHandler = async (query) => {
    try {
      setPaymentLoading(true);
      let res = await getApi(apiUrl.payment.get_list, {
        ...query,
      });
      const data = res?.data;
      setPaymentLists(data);
    } catch (err) {
      setErrorState(true, err?.message);
    } finally {
      setPaymentLoading(false);
    }
  };
  const onPrintHandler = async (payload: any) => {
    try {
      await postApi(apiUrl.grade_invoice.post_print, {
        ...payload,
      });

      let tempInvoices: InvoiceInterface[] = [...lists];
      payload?.invoice_ids?.forEach((e) => {
        let index = tempInvoices?.findIndex((_e) => _e?.id == e);
        if (index > -1) {
          tempInvoices[index].printed_at = new Date().toDateString();
        }
      });
      setLists(tempInvoices);
    } catch (err) {
      setErrorState(true, err?.message);
    } finally {
    }
  };
  const dataHandlers = {
    getListsHandler: async (query) => {
      try {
        setLoading(true);
        let res = await getApi(apiUrl.grade_invoice.get_lists, {
          ...query,
        });
        const data = res?.data;
        setLists(data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },

    deleteHandler: async (itemsID, callback: HandlerCallbackInterface) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this invoice?",
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(apiUrl.grade_invoice.delete(itemsID));
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Invoice deleted successfully");
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
  };

  const contextValues = {
    isLoading,
    isDetailsLoading,
    details,
    lists,
    isPaymentLoading,
    paymentLists,
    getPaymentHistoryHandler,
    onPrintHandler,
    generateInvoiceHandler: generateInvoiceHandler,
    handlers: dataHandlers,
  };

  return (
    <InvoiceContext.Provider value={contextValues}>
      {children}
    </InvoiceContext.Provider>
  );
};

export default DataContextProvider;
