import React, { createContext, useContext } from "react";

import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";

interface ContextInterface {
  instantPaymentHandler: (
    payload: any,
    onSuccessHandler?: (payload?: any) => any,
  ) => Promise<any>;
  studentFeeReceiveHandler?: (
    studentId: string,
    payload: any,
    onSuccessHandler?: (payload?: any) => any,
  ) => Promise<any>;
}
export const BillingHandlerContext = createContext<ContextInterface>({
  instantPaymentHandler: async (payload, onSuccessHandler) => {},
  studentFeeReceiveHandler: async (studentId, payload, onSuccessHandler) => {},
});

const DataContextProvider = ({ children }) => {
  const {
    handlers: { setLoadingState, setErrorState },
  } = useContext(AppContext);

  const { postApi } = Api();
  const handlers = {
    instantPaymentHandler: async (
      payload: any,
      onSuccessHandler: (payload?: any) => any,
    ) => {
      try {
        setLoadingState(true);
        const res = await postApi(
          apiUrl?.payment?.post_instantPayment,
          payload,
        );
        if (typeof onSuccessHandler === "function") {
          onSuccessHandler(res?.data);
        }
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoadingState(false);
      }
    },
    studentFeeReceiveHandler: async (
      studentId: string,
      payload: any,
      onSuccessHandler: (payload?: any) => any,
    ) => {
      try {
        setLoadingState(true);
        const res = await postApi(
          apiUrl?.student_fee?.post_addFee(studentId),
          payload,
        );
        if (typeof onSuccessHandler === "function") {
          onSuccessHandler(res?.data);
        }
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoadingState(false);
      }
    },
  };

  const contextValues = {
    ...handlers,
  };

  return (
    <BillingHandlerContext.Provider value={contextValues}>
      {children}
    </BillingHandlerContext.Provider>
  );
};

export default DataContextProvider;
