import React, { createContext, useContext } from "react";

import { FormikHelpers } from "formik";
import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";
import { HandlerCallbackInterface } from "interfaces";

interface ContextInterface {
  handlers: {
    getDetailsHandler(query: any): Promise<any>;
    editDetailsHandler(
      values: any,
      actions?: FormikHelpers<any>,
      callback?: HandlerCallbackInterface,
    ): any;
    publishResultHandler(query: any, callback?: HandlerCallbackInterface): any;
    importResultHandler(values: any): any;
  };
}

export const ResultDataContext = createContext<ContextInterface>({
  handlers: {
    getDetailsHandler: async (query) => {
      return [];
    },
    editDetailsHandler(values, actions, callback) {},
    publishResultHandler(query) {},
    importResultHandler(values) {},
  },
});

const DataContextProvider = ({ children }) => {
  const { postApi, getApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);

  const dataHandlers = {
    getDetailsHandler: async (query: any) => {
      try {
        const res = await getApi(apiUrl.result.get_list, query);
        return res?.data;
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    editDetailsHandler: async (
      values: any,
      actions: FormikHelpers<any>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        let res: any, message: string;
        res = await postApi(apiUrl.result.post_add, values);
        message = "Result added successfully";
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, message);
      } catch (err) {
        if (typeof err?.message === "object") {
          Object.keys(err?.message).map((e) => {
            actions?.setFieldError(e, err?.message[e]?.join(","));
          });
        }
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Validation error",
        );
      } finally {
        setLoadingState(false);
      }
    },
    publishResultHandler: async (
      values,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        let res, message;
        res = await postApi(apiUrl.result.post_publish, values);
        message = "Result published successfully";
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, message);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Validation error",
        );
      } finally {
        setLoadingState(false);
      }
    },
    async importResultHandler(values) {
      try {
        setLoadingState(true);
        const res = await postApi(apiUrl.result.post_import, {
          ...values,
        });
        setSuccessState(true, res?.data.message);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoadingState(false);
      }
    },
  };

  const contextValues = {
    handlers: dataHandlers,
  };

  return (
    <ResultDataContext.Provider value={contextValues}>
      {children}
    </ResultDataContext.Provider>
  );
};

export default DataContextProvider;
