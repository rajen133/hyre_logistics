import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import { useConfirmHook } from "hooks";
import {
  FeedbackSuggestionInterface,
  HandlerCallbackInterface,
  ModuleDataContextInterface,
} from "interfaces";

export const FeedbackSuggestionContext = createContext<
  ModuleDataContextInterface<FeedbackSuggestionInterface>
>({
  isDetailsLoading: false,
  isLoading: false,
  lists: [],
  details: undefined,
  handlers: {
    getListsHandler(query) {},
    getDetailsHandler(itemId) {},
    editDetailsHandler(values, actions, callback) {},
    deleteHandler(itemID, callback) {},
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
  const [details, setDetails] = useState(null);

  const dataHandlers = {
    getListsHandler: async (query?: any) => {
      let data: any = [];
      try {
        setLoading(true);
        let res = await getApi(apiUrl.suggestionFeedback.get_lists, {
          ...query,
        });
        data = res?.data;
        setLists(data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
      return data;
    },
    getDetailsHandler: async (itemId: string) => {
      try {
        setDetailsLoading(true);
        setDetails(undefined);
        let res = await getApi(apiUrl.suggestionFeedback.get_details(itemId));
        setDetails(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    editDetailsHandler: async (
      values,
      actions: FormikHelpers<FeedbackSuggestionInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(
            apiUrl.suggestionFeedback.put_edit(isEdit),
            values,
          );
          message = "Updated successfully";
        } else {
          res = await postApi(apiUrl.suggestionFeedback.post_create, values);
          message = "Added successfully";
        }
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, res?.message || message);
      } catch (err) {
        if (typeof err?.message === "object") {
          Object.keys(err?.message).map((e) => {
            actions?.setFieldError(e, err?.message[e]?.join(","));
          });
        }
        setErrorState(
          true,
          typeof err?.message === "string"
            ? err?.message
            : "Something went wrong",
        );
      } finally {
        setLoadingState(false);
      }
    },
    deleteHandler: async (
      itemsID: string,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this?",
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(apiUrl.suggestionFeedback.delete(itemsID));
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Deleted successfully");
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
    <FeedbackSuggestionContext.Provider value={contextValues}>
      {children}
    </FeedbackSuggestionContext.Provider>
  );
};

export default DataContextProvider;
