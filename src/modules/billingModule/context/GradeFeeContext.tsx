import React, { createContext, useContext, useState } from "react";

import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import { useConfirmHook } from "hooks";
import {
  GradeFeeInterface,
  HandlerCallbackInterface,
  ModuleDataContextInterface,
} from "interfaces";

interface ContextInterface
  extends ModuleDataContextInterface<GradeFeeInterface> {
  editDetailsHandler(
    {
      updatePayload,
      deletePayload,
      createPayload,
    }: {
      updatePayload: GradeFeeInterface[];
      deletePayload: string[];
      createPayload: GradeFeeInterface[];
    },
    callbackHandler?: HandlerCallbackInterface,
  ): any;
}

export const GradeFeeContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  isLoading: false,
  lists: [],
  details: undefined,
  editDetailsHandler(payload, callbackHandler) {},
  handlers: {
    getListsHandler(query) {},
    getDetailsHandler(itemId) {},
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
  async function editDetailsHandler(
    {
      updatePayload,
      deletePayload,
      createPayload,
    }: {
      updatePayload: GradeFeeInterface[];
      deletePayload: string[];
      createPayload: GradeFeeInterface[];
    },
    callback?: HandlerCallbackInterface,
  ) {
    try {
      setLoadingState(true);
      await Promise.all([
        ...updatePayload?.map((e) => {
          return putApi(apiUrl.grade_fee.put_edit(e?.id), e);
        }),
        ...createPayload?.map((e) => {
          return postApi(apiUrl.grade_fee.post_add, e);
        }),
        ...deletePayload?.map((e) => {
          return deleteApi(apiUrl.grade_fee.delete(e));
        }),
      ]);
      if (typeof callback?.onSuccess === "function") {
        await callback.onSuccess("");
      }
      setSuccessState(true, "Action Successful");
    } catch (err) {
    } finally {
      setLoadingState(false);
    }
  }
  const dataHandlers = {
    getListsHandler: async (query) => {
      try {
        setLoading(true);
        let res = await getApi(apiUrl.grade_fee.get_lists, {
          ...query,
        });
        const data = res?.data;
        setLists(data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    getDetailsHandler: async (itemId: string) => {
      try {
        setDetailsLoading(true);
        setDetails(undefined);
        let res = await getApi(apiUrl.grade_fee.get_details(itemId));
        setDetails(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },

    deleteHandler: async (itemsID, callback: HandlerCallbackInterface) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this grade fee?",
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(apiUrl.grade_fee.delete(itemsID));
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Grade fee deleted successfully");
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
    editDetailsHandler: editDetailsHandler,
    handlers: dataHandlers,
  };

  return (
    <GradeFeeContext.Provider value={contextValues}>
      {children}
    </GradeFeeContext.Provider>
  );
};

export default DataContextProvider;
