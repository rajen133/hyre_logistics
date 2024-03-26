import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import {
  HandlerCallbackInterface,
  ModuleDataContextInterface,
  NoteInterface,
} from "interfaces";
import { useConfirmHook } from "hooks";
import { Outlet } from "react-router-dom";

interface ContextInterface extends ModuleDataContextInterface<NoteInterface> {
  assignGradeHandler(payload: any, callback: HandlerCallbackInterface): any;
}

export const NotesContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  details: undefined,
  isLoading: false,
  lists: [],
  assignGradeHandler(payload, callback) {},
  handlers: {
    getListsHandler(query) {},
    getDetailsHandler(itemId) {},
    editDetailsHandler(values, actions, callback): any {},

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
    getListsHandler: async (query) => {
      try {
        setLoading(true);
        let res = await getApi(apiUrl.notes.get_lists, query);
        setLists(res.data);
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
        let res = await getApi(apiUrl.notes.get_details(itemId));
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
      actions: FormikHelpers<NoteInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(apiUrl.notes.put_edit(isEdit), values);
          message = "Notes updated successfully";
        } else {
          res = await postApi(apiUrl.notes.post_add, values);
          message = "Notes added successfully";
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
          typeof err?.message === "string" ? err?.message : "Validation error",
        );
      } finally {
        setLoadingState(false);
      }
    },
    assignGradeHandler: async (values, callback: HandlerCallbackInterface) => {
      try {
        setLoadingState(true);
        let payload = { ...values };
        if (payload?.id) {
          delete payload["id"];
        }
        const res: any = await postApi(
          apiUrl.notes.post_assign(values?.id),
          payload,
        );

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, res?.message);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Validation error",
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
          "Are you sure you want to delete this notes?",
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(apiUrl.notes.delete(itemsID));
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Note deleted successfully");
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
    assignGradeHandler: dataHandlers?.assignGradeHandler,
    handlers: dataHandlers,
  };
  return (
    <NotesContext.Provider value={contextValues}>
      <Outlet />
    </NotesContext.Provider>
  );
};

export default DataContextProvider;
