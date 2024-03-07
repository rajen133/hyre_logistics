import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import {
  HandlerCallbackInterface,
  NotificationInterface,
  ModuleDataContextInterface,
} from "interfaces";
import { useConfirmHook } from "hooks";

interface ContextInterface
  extends ModuleDataContextInterface<NotificationInterface> {
  isMyNotificationLoading: boolean;
  myNotifications: NotificationInterface[];
  getMyNotificationHandler(query?: any): any;
  seenNotificationHandler(id?: string): any;
}

export const NotificationContext = createContext<ContextInterface>({
  isLoading: false,
  isMyNotificationLoading: false,
  myNotifications: [],
  lists: [],
  getMyNotificationHandler(query?: any): any {},
  seenNotificationHandler(id) {},
  handlers: {
    getListsHandler(query?: any) {},
    deleteHandler(itemID: string, callback) {},
  },
});

const DataContextProvider = ({ children }) => {
  const { postApi, getApi, deleteApi } = Api();
  const { confirm } = useConfirmHook();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isMyNotificationLoading, setMyNotificationLoading] = useState(false);
  const [lists, setLists] = useState([]);
  const [myNotifications, setMyNotifications] = useState([]);

  const dataHandlers = {
    getListsHandler: async (query) => {
      try {
        setLoading(true);
        let res = await getApi(apiUrl.notification.get_lists, {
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
    getMyNotificationHandler: async (query: any) => {
      try {
        setMyNotificationLoading(true);
        let res = await getApi(apiUrl.notification.get_myNotifications, {
          ...query,
        });
        const data = res?.data;
        setMyNotifications(data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setMyNotificationLoading(false);
      }
    },
    async seenNotificationHandler(id: string) {
      try {
        await postApi(apiUrl.notification.post_seenNotification(id), {});
      } catch (err) {
      } finally {
      }
    },

    editDetailsHandler: async (
      values,
      actions: FormikHelpers<NotificationInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);

        const res: any = await postApi(apiUrl.notification.post_add, values);

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(
          true,
          res?.message || "Notification send successfully.",
        );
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
    deleteHandler: async (itemsID: any, callback: HandlerCallbackInterface) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this notification?",
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(apiUrl.notification.delete(itemsID));
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Notification deleted successfully");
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
    isMyNotificationLoading,
    myNotifications,
    lists,
    handlers: dataHandlers,
    getMyNotificationHandler: dataHandlers.getMyNotificationHandler,
    seenNotificationHandler: dataHandlers?.seenNotificationHandler,
  };

  return (
    <NotificationContext.Provider value={contextValues}>
      {children}
    </NotificationContext.Provider>
  );
};

export default DataContextProvider;
