import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import {
  BookInterface,
  HandlerCallbackInterface,
  LibrarySettingInterface,
} from "interfaces";
import { useConfirmHook } from "hooks";
import { CheckoutBookInterface } from "../interfaces";

interface ContextInterface {
  isLoading: boolean;
  isSearchLoading: boolean;
  isDetailsLoading: boolean;
  lists: BookInterface[];
  searchLists: BookInterface[];
  details: BookInterface;
  handlers: {
    getListsHandler(query);
    searchBookHandler(searchText: string);
    checkoutBookHandler(
      values: CheckoutBookInterface,
      callback?: HandlerCallbackInterface
    );
    importBookHandler(values, callback?: HandlerCallbackInterface);
    getDetailsHandler(itemId);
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
  isSearchLoading: false,
  lists: [],
  searchLists: [],
  details: undefined,
  handlers: {
    checkoutBookHandler(values, callback) {},
    getListsHandler(query) {},
    searchBookHandler(searchText: string) {},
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
  const [isLoading, setLoading] = useState(true);
  const [isSearchLoading, setSearchLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [lists, setLists] = useState([]);
  const [searchLists, setSearchLists] = useState<BookInterface[]>([]);
  const [details, setDetails] = useState(null);
  const dataHandlers = {
    searchBookHandler: async (searchText: string) => {
      try {
        setSearchLoading(true);
        if (searchText) {
          let res = await getApi(apiUrl.book.get_bookSearch, {
            search_text: searchText,
            borrower: true,
            reservation: true,
            fine: true,
          });
          const data = res?.data;
          setSearchLists(Array.isArray(data) ? data : Object.values(data));
        } else {
          setSearchLists([]);
        }
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setSearchLoading(false);
      }
    },
    getListsHandler: async (query: any) => {
      try {
        setLoading(true);
        let res = await getApi(
          query?.search_text
            ? apiUrl.book.get_bookSearch
            : apiUrl.book.get_lists,
          {
            ...query,
          }
        );
        const data = res?.data;
        setLists(Array.isArray(data) ? data : Object.values(data));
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
        let res = await getApi(apiUrl.book.get_details(itemId));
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
          res = await putApi(apiUrl.book.put_edit(isEdit), values);
          message = "Book updated successfully";
        } else {
          res = await postApi(apiUrl.book.post_add, values);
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
        let res: any = await postApi(
          apiUrl.librarySettings.post_setting,
          values
        );
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, res?.message);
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
        let res = await deleteApi(apiUrl.book.delete(itemsID));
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
        let res = await postApi(apiUrl.book.post_importBook, values);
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
    checkoutBookHandler: async (
      values: CheckoutBookInterface,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        let res: any = await postApi(apiUrl.book.post_checkoutBook, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSearchLists([]);
        setSuccessState(true, res?.message);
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
    isSearchLoading,
    isDetailsLoading,
    details,
    lists,
    searchLists,
    handlers: dataHandlers,
  };

  return (
    <BookDataContext.Provider value={contextValues}>
      {children}
    </BookDataContext.Provider>
  );
};

export default DataContextProvider;
