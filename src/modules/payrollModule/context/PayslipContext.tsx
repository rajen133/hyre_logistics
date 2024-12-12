import React, { createContext, useContext, useState } from "react";

import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import { useConfirmHook } from "hooks";
import {
  BasicSalaryInterface,
  HandlerCallbackInterface,
  ModuleDataContextInterface,
  PayslipInterface,
} from "interfaces";
import { FormikHelpers } from "formik";

export const PayslipContext = createContext<
  ModuleDataContextInterface<PayslipInterface>
>({
  isDetailsLoading: false,
  isLoading: false,
  lists: [],
  handlers: {
    getListsHandler(query) {},
    editDetailsHandler(values, actions, callback): any {},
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
  const [details, setDetails] = useState(null);

  const dataHandlers = {
    getListsHandler: async (query?: any) => {
      try {
        setLoading(true);
        let res = await getApi(apiUrl.payslip.get_lists, {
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

    editDetailsHandler: async (
      values: any,
      actions: FormikHelpers<BasicSalaryInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);

        const res: any = await postApi(apiUrl.payslip.post_generate, values);

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, res?.message);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Validation error",
        );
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
    handlers: dataHandlers,
  };

  return (
    <PayslipContext.Provider value={contextValues}>
      {children}
    </PayslipContext.Provider>
  );
};

export default DataContextProvider;
