import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { BankInterface, HandlerCallbackInterface } from "interfaces";
import useConfirm from "../../../hooks/useConfirmHook";

interface ContextInterface {
  isLoading: boolean;
  banks: BankInterface[];
  isDetailsLoading: boolean;
  bankDetails: BankInterface;
  handlers: {
    getBanksHandler();
    getBankDetailsHandler(itemId: string);
    editBankHandler(
      values,
      actions?: FormikHelpers<BankInterface>,
      callback?: HandlerCallbackInterface
    );
    deleteBankHandler(itemID: string, callback?: HandlerCallbackInterface);
  };
}

export const BankContext = createContext<ContextInterface>({
  isLoading: false,
  banks: [],
  bankDetails: undefined,
  isDetailsLoading: false,
  handlers: {
    getBanksHandler() {},
    deleteBankHandler(itemID: string, callback) {},
    getBankDetailsHandler(itemId: string) {},
    editBankHandler(values, actions, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi, deleteApi, putApi } = Api();
  const { confirm } = useConfirm();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);

  const [banks, setBanks] = useState([]);
  const [bankDetails, setBankDetails] = useState();

  const dataHandlers = {
    getBanksHandler: async () => {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.bank.get_banks);
        setBanks(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    async getBankDetailsHandler(itemId) {
      try {
        setDetailsLoading(true);
        setBankDetails(undefined);
        let res = await getApi(ApiUrl.bank.get_bankDetails(itemId));
        setBankDetails(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    editBankHandler: async (
      values,
      actions: FormikHelpers<BankInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(ApiUrl.bank.put_editBank(isEdit), values);
          message = "Bank updated successfully";
        } else {
          res = await postApi(ApiUrl.bank.post_addBank, values);
          message = "Bank added successfully";
        }
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, message);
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
    deleteBankHandler: async (
      itemsID: string,
      callback: HandlerCallbackInterface
    ) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this bank ?"
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.bank.delete_bank(itemsID));

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Bank deleted successfully");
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
    banks,
    isDetailsLoading,
    bankDetails,
    handlers: dataHandlers,
  };

  return (
    <BankContext.Provider value={contextValues}>
      <Outlet />
    </BankContext.Provider>
  );
};

export default DataContextProvider;
