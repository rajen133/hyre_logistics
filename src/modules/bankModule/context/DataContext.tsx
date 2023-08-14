import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { BankInterface, HandlerCallbackInterface } from "interfaces";

interface ContextInterface {
  isLoading: boolean;
  handlers: {
    createBankHandler(
      values,
      actions?: FormikHelpers<BankInterface>,
      callback?: HandlerCallbackInterface
    );
  };
}

export const BankContext = createContext<ContextInterface>({
  isLoading: false,
  handlers: {
    createBankHandler(values, actions, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const dataHandlers = {
    createBankHandler: async (
      values,
      actions: FormikHelpers<BankInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        let res = await postApi(ApiUrl.bank.post_addBank, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Bank added successfully");
      } catch (err) {
        if (err?.message?.code && err?.message?.code?.length > 0) {
          const message = err?.message?.code[0];
          setErrorState(true, message);
          actions?.setFieldError("code", message);
        } else {
          setErrorState(true, err?.message);
        }
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(false);
      }
    },
  };

  const contextValues = {
    isLoading,
    handlers: dataHandlers,
  };

  return (
    <BankContext.Provider value={contextValues}>
      <Outlet />
    </BankContext.Provider>
  );
};

export default DataContextProvider;
