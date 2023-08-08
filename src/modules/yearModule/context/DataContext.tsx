import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { HandlerCallbackInterface, YearInterface } from "interfaces";

interface ContextInterface {
  isLoading: boolean;
  handlers: {
    createYearHandler(
      values,
      actions?: FormikHelpers<YearInterface>,
      callback?: HandlerCallbackInterface
    );
  };
}

export const YearContext = createContext<ContextInterface>({
  isLoading: false,
  handlers: {
    createYearHandler(values, actions, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const dataHandlers = {
    createYearHandler: async (
      values,
      actions: FormikHelpers<YearInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        let res = await postApi(ApiUrl.year.post_addYear, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Year added successfully");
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
    <YearContext.Provider value={contextValues}>
      <Outlet />
    </YearContext.Provider>
  );
};

export default DataContextProvider;
