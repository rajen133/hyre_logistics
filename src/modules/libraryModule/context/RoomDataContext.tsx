import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { useConfirmHook } from "hooks";
import { HandlerCallbackInterface, RoomInterface } from "interfaces";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  lists: RoomInterface[];
  details: RoomInterface;
  handlers: {
    getListsHandler(query);
    getDetailsHandler(itemId);
    editDetailsHandler(
      values,
      actions?: FormikHelpers<RoomInterface>,
      callback?: HandlerCallbackInterface
    );
    deleteHandler(itemID: string, callback?: HandlerCallbackInterface);
  };
}

export const RoomDataContext = createContext<ContextInterface>({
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
    getListsHandler: async (query) => {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.room.get_lists, {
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
    getDetailsHandler: async (itemId) => {
      try {
        setDetailsLoading(true);
        setDetails(undefined);
        let res = await getApi(ApiUrl.room.get_details(itemId));
        setDetails(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    editDetailsHandler: async (
      values,
      actions: FormikHelpers<RoomInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(ApiUrl.room.put_edit(isEdit), values);
          message = "Room updated successfully";
        } else {
          res = await postApi(ApiUrl.room.post_add, values);
          message = "Room added successfully";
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
          "Are you sure you want to delete this room?"
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.room.delete(itemsID));
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Room deleted successfully");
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
    <RoomDataContext.Provider value={contextValues}>
      {children}
    </RoomDataContext.Provider>
  );
};

export default DataContextProvider;
