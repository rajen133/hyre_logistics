import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import {
  HandlerCallbackInterface,
  QuestionCategoryInterface,
} from "interfaces";
import { useConfirmHook } from "hooks";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  lists: QuestionCategoryInterface[];
  details: QuestionCategoryInterface;
  handlers: {
    getListsHandler();
    getDetailsHandler(itemId);
    editDetailsHandler(
      values,
      actions?: FormikHelpers<QuestionCategoryInterface>,
      callback?: HandlerCallbackInterface
    );
    deleteHandler(itemID: string, callback?: HandlerCallbackInterface);
  };
}

export const DataContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  isLoading: false,
  lists: [],
  details: undefined,
  handlers: {
    getListsHandler() {},
    getDetailsHandler(itemId) {},
    editDetailsHandler(values, actions, callback) {},
    deleteHandler(itemID, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi, putApi, deleteApi } = Api();
  const { confirm } = useConfirmHook();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [lists, setLists] = useState([]);
  const [details, setDetails] = useState(null);

  const dataHandlers = {
    getListsHandler: async () => {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.questionCategory.get_lists);
        setLists(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    getDetailsHandler: async (itemId) => {
      try {
        setDetailsLoading(true);
        setDetails(undefined);
        let res = await getApi(ApiUrl.questionCategory.get_details(itemId));
        let data = res?.data;
        setDetails(data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    editDetailsHandler: async (
      values,
      actions: FormikHelpers<QuestionCategoryInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(ApiUrl.questionCategory.put_edit(isEdit), values);
          message = "Question category updated successfully";
        } else {
          res = await postApi(ApiUrl.questionCategory.post_add, values);
          message = "Question category added successfully";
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
        setLoadingState(false);
      }
    },
    deleteHandler: async (itemsID, callback: HandlerCallbackInterface) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this question category?"
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.questionCategory.delete(itemsID));
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Question category deleted successfully");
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
    handlers: dataHandlers,
  };

  return (
    <DataContext.Provider value={contextValues}>
      <Outlet />
    </DataContext.Provider>
  );
};

export default DataContextProvider;
