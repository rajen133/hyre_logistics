import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";
import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { useConfirmHook } from "hooks";
import { HandlerCallbackInterface, QuestionInterface } from "interfaces";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  lists: QuestionInterface[];
  details: QuestionInterface;
  generatedQuestions: QuestionInterface[];
  handlers: {
    getListsHandler(query);
    generateQuestionHandler(query);
    getDetailsHandler(itemId);
    editDetailsHandler(
      values,
      actions?: FormikHelpers<QuestionInterface>,
      callback?: HandlerCallbackInterface
    );
    deleteHandler(itemID: string, callback?: HandlerCallbackInterface);
  };
}

export const DataContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  isLoading: false,
  lists: [],
  generatedQuestions: [],
  details: undefined,
  handlers: {
    getListsHandler(query) {},
    generateQuestionHandler(query) {},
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
  const [generatedQuestions, setGeneratedQuestions] = useState([]);

  const dataHandlers = {
    getListsHandler: async (query) => {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.question.get_lists, query);
        setLists(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    generateQuestionHandler: async (query) => {
      try {
        setLoadingState(true);
        setGeneratedQuestions([]);
        let res = await postApi(ApiUrl.question.post_generate, query);
        setGeneratedQuestions(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoadingState(false);
      }
    },
    getDetailsHandler: async (itemId) => {
      try {
        setDetailsLoading(true);
        setDetails(undefined);
        let res = await getApi(ApiUrl.question.get_details(itemId));
        let data = res?.data;
        let payload = { ...data };
        if (typeof payload?.answers === "string") {
          payload.answers = JSON.parse(payload?.answers);
        }
        setDetails(payload);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    editDetailsHandler: async (
      values,
      actions: FormikHelpers<QuestionInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(ApiUrl.question.put_edit(isEdit), values);
          message = "Question updated successfully";
        } else {
          res = await postApi(ApiUrl.question.post_add, values);
          message = "Question added successfully";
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
          "Are you sure you want to delete this question?"
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.question.delete(itemsID));
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Question deleted successfully");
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
    generatedQuestions,
    handlers: dataHandlers,
  };

  return (
    <DataContext.Provider value={contextValues}>
      <Outlet />
    </DataContext.Provider>
  );
};

export default DataContextProvider;
