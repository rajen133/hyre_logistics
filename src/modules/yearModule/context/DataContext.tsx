import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { HandlerCallbackInterface, YearInterface } from "interfaces";
import useConfirm from "../../../hooks/useConfirmHook";

interface ContextInterface {
  isLoading: boolean;
  years: YearInterface[];
  isDetailsLoading: boolean;
  yearDetails: YearInterface;
  handlers: {
    getYearsHandler();
    getYearDetailsHandler(itemId);
    setActiveYearHandler(itemID, callback?: HandlerCallbackInterface);
    editYearHandler(
      values,
      actions?: FormikHelpers<YearInterface>,
      callback?: HandlerCallbackInterface
    );
    deleteYearHandler(itemID: string, callback?: HandlerCallbackInterface);
  };
}

export const YearContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  yearDetails: undefined,
  isLoading: false,
  years: [],
  handlers: {
    getYearsHandler() {},
    getYearDetailsHandler(itemId) {},
    setActiveYearHandler(itemID, callback) {},
    editYearHandler(values, actions, callback) {},
    deleteYearHandler(itemID, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi, putApi, deleteApi } = Api();
  const { confirm } = useConfirm();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);

  const [years, setYears] = useState([]);
  const [yearDetails, setYearDetails] = useState();

  const dataHandlers = {
    async getYearsHandler() {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.year.get_years);
        setYears(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    async getYearDetailsHandler(itemId) {
      try {
        setDetailsLoading(true);
        setYearDetails(undefined);
        let res = await getApi(ApiUrl.year.get_yearDetails(itemId));
        setYearDetails(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    setActiveYearHandler: async (
      itemID,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        let res = await getApi(ApiUrl.year.get_setActiveYears(itemID));
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Validation error"
        );
      } finally {
        setLoadingState(false);
      }
    },
    editYearHandler: async (
      values,
      actions: FormikHelpers<YearInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(ApiUrl.year.put_editYear(isEdit), values);
          message = "Year updated successfully";
        } else {
          res = await postApi(ApiUrl.year.post_addYear, values);
          message = "Year added successfully";
        }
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
          typeof err?.message === "string" ? err?.message : "Validation error"
        );
      } finally {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(false);
      }
    },
    deleteYearHandler: async (itemsID, callback: HandlerCallbackInterface) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this Year ?"
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.year.delete_year(itemsID));
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Year deleted successfully");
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
    yearDetails,
    years,
    handlers: dataHandlers,
  };

  return (
    <YearContext.Provider value={contextValues}>
      <Outlet />
    </YearContext.Provider>
  );
};

export default DataContextProvider;
