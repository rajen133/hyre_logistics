import React, { createContext, useContext, useState } from "react";

import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";
import { BillingGeneralContextInterface } from "./interface";
export const BillingGeneralContext =
  createContext<BillingGeneralContextInterface>({
    isPredictedIncomeLoading: false,
    predictedIncomes: {},
    async getPredictedIncomeHandler(yearId) {},
    instantPaymentHandler: async (payload, onSuccessHandler) => {},
    studentFeeReceiveHandler: async (
      studentId,
      payload,
      onSuccessHandler,
    ) => {},
  });

const DataContextProvider = ({ children }) => {
  const {
    handlers: { setLoadingState, setErrorState },
  } = useContext(AppContext);
  const [isPredictedIncomeLoading, setPredictedIncomeLoading] = useState(false);
  const [predictedIncomes, setPredictedIncomes] = useState({});

  const { postApi, getApi } = Api();
  const handlers = {
    async getPredictedIncomeHandler(yearId: string) {
      try {
        setPredictedIncomeLoading(true);
        const res = await getApi(apiUrl?.income?.get_predict, {
          year: yearId,
        });
        setPredictedIncomes(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setPredictedIncomeLoading(false);
      }
    },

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
    predictedIncomes,
    isPredictedIncomeLoading,
    ...handlers,
  };

  return (
    <BillingGeneralContext.Provider value={contextValues}>
      {children}
    </BillingGeneralContext.Provider>
  );
};

export default DataContextProvider;
