import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import {
  BookInterface,
  BookQueryTypeEnum,
  HandlerCallbackInterface,
  LibrarySettingInterface,
} from "interfaces";
import { useConfirmHook } from "hooks";
import { CheckoutBookInterface } from "../interfaces";

interface ContextInterface {
  isLoading: boolean;
  isSearchLoading: boolean;
  isDetailsLoading: boolean;
  isMyBookListLoading: boolean;
  isBookReportLoading: boolean;
  lists: BookInterface[];
  searchLists: BookInterface[];
  myBookLists: {
    [BookQueryTypeEnum.BORROWER]: BookInterface[];
    [BookQueryTypeEnum.RESERVATION]: BookInterface[];
  };
  bookReports: BookInterface[];
  details: BookInterface;
  bookProfile: BookInterface[];
  handlers: {
    getListsHandler(query: any): any;
    getMyBookListsHandler(query: any): any;
    getBookReportHandler(query: any): any;
    searchBookHandler(searchText: string): any;
    checkoutBookHandler(
      values: CheckoutBookInterface,
      callback?: HandlerCallbackInterface,
    ): any;
    importBookHandler(values: any, callback?: HandlerCallbackInterface): any;
    getDetailsHandler(itemId: string): any;
    getBookProfileHandler(group_name: string): any;
    editDetailsHandler(
      values: any,
      actions?: FormikHelpers<BookInterface>,
      callback?: HandlerCallbackInterface,
    ): any;
    addBookQuantityHandler(
      values: any,
      callback?: HandlerCallbackInterface,
    ): any;
    editLibraryDetailsHandler(
      values: any,
      actions?: FormikHelpers<LibrarySettingInterface>,
      callback?: HandlerCallbackInterface,
    ): any;
    recycleBookHandler(values: any, callback?: HandlerCallbackInterface): any;
    deleteHandler(itemID: string, callback?: HandlerCallbackInterface): any;
  };
}

export const BookDataContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  isLoading: false,
  isSearchLoading: false,
  isMyBookListLoading: false,
  isBookReportLoading: false,
  bookReports: [],
  myBookLists: undefined,
  lists: [],
  searchLists: [],
  details: undefined,
  bookProfile: [],
  handlers: {
    getMyBookListsHandler(query) {},
    getBookReportHandler(query) {},
    checkoutBookHandler(values, callback) {},
    getListsHandler(query) {},
    searchBookHandler(searchText: string) {},
    getDetailsHandler(item_id) {},
    getBookProfileHandler(group_name) {},
    editDetailsHandler(values, actions, callback) {},
    editLibraryDetailsHandler(values, actions, callback) {},
    deleteHandler(itemID, callback) {},
    importBookHandler(values, callback) {},
    addBookQuantityHandler(value, callback): any {},
    recycleBookHandler(value, callback): any {},
  },
});

const DataContextProvider = ({ children }) => {
  const { postApi, getApi, putApi, deleteApi } = Api();
  const { confirm } = useConfirmHook();
  const {
    state: { profileDetails },
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isMyBookListLoading, setMyBookListLoading] = useState(false);
  const [isSearchLoading, setSearchLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [isBookReportLoading, setBookReportLoading] = useState(false);
  const [myBookLists, setMyBookLists] = useState(undefined);
  const [lists, setLists] = useState([]);
  const [bookReports, setBookReports] = useState([]);
  const [searchLists, setSearchLists] = useState<BookInterface[]>([]);
  const [details, setDetails] = useState(undefined);
  const [bookProfile, setBookProfile] = useState([]);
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
          },
        );
        const data = res?.data;
        setLists(Array.isArray(data) ? data : Object.values(data));
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    getMyBookListsHandler: async (query: any) => {
      try {
        setMyBookListLoading(true);
        let res = await getApi(apiUrl.book.get_myBookList(profileDetails?.id), {
          ...query,
        });
        setMyBookLists(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setMyBookListLoading(false);
      }
    },
    getBookReportHandler: async (query: any) => {
      try {
        setBookReportLoading(true);
        let res = await getApi(apiUrl.book.get_bookReport, {
          ...query,
        });
        setBookReports(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setBookReportLoading(false);
      }
    },
    getDetailsHandler: async (item_id: string) => {
      try {
        setDetailsLoading(true);
        setDetails([]);
        let res = await getApi(apiUrl.book.get_details(item_id));
        setDetails(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    getBookProfileHandler: async (group_name: string) => {
      try {
        setDetailsLoading(true);
        setBookProfile([]);
        let res = await getApi(apiUrl.book.get_lists, {
          group: group_name,
          individual: 1,
        });
        setBookProfile(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    editDetailsHandler: async (
      values,
      actions: FormikHelpers<BookInterface>,
      callback: HandlerCallbackInterface,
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
          typeof err?.message === "string" ? err?.message : "Validation error",
        );
      } finally {
        setLoadingState(false);
      }
    },
    recycleBookHandler: async (
      values: any,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);

        const res: any = await putApi(
          apiUrl.book.put_recycleBook(values?.id),
          values,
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
    addBookQuantityHandler: async (
      values,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        const res = await postApi(apiUrl.book.put_addQuantity(values?.id), {
          quantity: values?.quantity,
        });
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(
          true,
          res?.data?.message || "Quantity added successfully",
        );
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Validation error",
        );
      } finally {
        setLoadingState(false);
      }
    },
    editLibraryDetailsHandler: async (
      values,
      actions: FormikHelpers<LibrarySettingInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        let res: any = await postApi(
          apiUrl.librarySettings.post_setting,
          values,
        );
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, res?.data?.message);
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
    deleteHandler: async (itemsID, callback: HandlerCallbackInterface) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this book?",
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
      callback: HandlerCallbackInterface,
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
    isMyBookListLoading,
    isBookReportLoading,
    bookReports,
    myBookLists,
    details,
    lists,
    searchLists,
    bookProfile,
    handlers: dataHandlers,
  };

  return (
    <BookDataContext.Provider value={contextValues}>
      {children}
    </BookDataContext.Provider>
  );
};

export default DataContextProvider;
