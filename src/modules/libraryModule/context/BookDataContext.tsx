import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import {
  HandlerCallbackInterface,
  BookInterface,
  LibrarySettingInterface,
} from "interfaces";
import { useConfirmHook } from "hooks";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  librarySettings: LibrarySettingInterface;
  lists: BookInterface[];
  details: BookInterface;
  handlers: {
    getListsHandler(query);
    importBookHandler(values, callback?: HandlerCallbackInterface);
    getDetailsHandler(itemId);
    getLibrarySettingDetailsHandler();
    editDetailsHandler(
      values,
      actions?: FormikHelpers<BookInterface>,
      callback?: HandlerCallbackInterface
    );
    editLibraryDetailsHandler(
      values,
      actions?: FormikHelpers<LibrarySettingInterface>,
      callback?: HandlerCallbackInterface
    );
    deleteHandler(itemID: string, callback?: HandlerCallbackInterface);
  };
}

export const BookDataContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  isLoading: false,
  lists: [],
  details: undefined,
  librarySettings: undefined,
  handlers: {
    getListsHandler(query) {},
    getLibrarySettingDetailsHandler() {},
    getDetailsHandler(itemId) {},
    editDetailsHandler(values, actions, callback) {},
    editLibraryDetailsHandler(values, actions, callback) {},
    deleteHandler(itemID, callback) {},
    importBookHandler(values, callback) {},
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
  const [librarySettings, setLibrarySettings] = useState(null);
  const dataHandlers = {
    getListsHandler: async (query) => {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.book.get_lists, {
          ...query,
        });
        const data = res?.data;
        setLists(Array.isArray(data) ? data : Object.values(data));
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    getLibrarySettingDetailsHandler: async () => {
      try {
        let res = await getApi(ApiUrl.librarySettings.get_setting, {});
        const data = res?.data;
        let payload = {};
        data?.forEach((e) => {
          payload[e?.title] =
            typeof e?.value === "string" ? parseInt(e?.value) : e?.value;
        });

        setLibrarySettings(payload);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getDetailsHandler: async (itemId) => {
      try {
        setDetailsLoading(true);
        setDetails(undefined);
        let res = await getApi(ApiUrl.book.get_details(itemId));
        setDetails(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    editDetailsHandler: async (
      values,
      actions: FormikHelpers<BookInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(ApiUrl.book.put_edit(isEdit), values);
          message = "Book updated successfully";
        } else {
          res = await postApi(ApiUrl.book.post_add, values);
          message = "Book added successfully";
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
    editLibraryDetailsHandler: async (
      values,
      actions: FormikHelpers<LibrarySettingInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        let res = await postApi(ApiUrl.librarySettings.post_setting, values);
        let message = "Setting updated successfully";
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
          "Are you sure you want to delete this book?"
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.book.delete(itemsID));
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Book deleted successfully");
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    importBookHandler: async (values, callback: HandlerCallbackInterface) => {
      try {
        setLoadingState(true);
        let res = await postApi(ApiUrl.book.post_importBook, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Book uploaded successfully");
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
    librarySettings,
    handlers: dataHandlers,
  };

  return (
    <BookDataContext.Provider value={contextValues}>
      {children}
    </BookDataContext.Provider>
  );
};

export default DataContextProvider;
