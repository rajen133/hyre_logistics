import React, { createContext, useContext, useState } from "react";

import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import {
  HandlerCallbackInterface,
  ModuleDataContextInterface,
  PayslipInterface,
} from "interfaces";
import { FormikHelpers } from "formik";

export const PayslipContext = createContext<
  ModuleDataContextInterface<PayslipInterface>
>({
  isLoading: false,
  lists: [],
  handlers: {
    getListsHandler(query) {},
    editDetailsHandler(values, actions, callback): any {},
  },
});

const DataContextProvider = ({ children }) => {
  const { postApi, getApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [lists, setLists] = useState([]);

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
      actions: FormikHelpers<PayslipInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);

        const res: any = await postApi(apiUrl.payslip.post_generate, values);

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, res?.message || "Payslip generated successfully");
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
    lists,
    handlers: dataHandlers,
  };

  return (
    <PayslipContext.Provider value={contextValues}>
      {children}
    </PayslipContext.Provider>
  );
};

export default DataContextProvider;
