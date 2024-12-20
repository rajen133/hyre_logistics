import React, { createContext, useContext, useEffect, useState } from "react";

import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext, PusherContext } from "context";
import { NotificationInterface, PusherEventEnum } from "interfaces";

interface ContextInterface {
  isFetchedAlready: boolean;
  isMyNotificationLoading: boolean;
  myNotifications: NotificationInterface[];
  getMyNotificationHandler(query?: any): any;
  seenNotificationHandler(id?: string): any;
}

export const MyNotificationContext = createContext<ContextInterface>({
  isMyNotificationLoading: false,
  isFetchedAlready: false,
  myNotifications: [],
  getMyNotificationHandler(query?: any): any {},
  seenNotificationHandler(id) {},
});

const DataContextProvider = ({ children }) => {
  const { postApi, getApi } = Api();
  const { user_specific_channel } = useContext(PusherContext);
  const {
    state: { isAuthenticated },
    handlers: { setErrorState },
  } = useContext(AppContext);
  const [isFetchedAlready, setIsFetchedAlready] = useState(false);
  const [isMyNotificationLoading, setMyNotificationLoading] = useState(false);
  const [myNotifications, setMyNotifications] = useState([]);
  useEffect(() => {
    if (!isAuthenticated) {
      setMyNotifications([]);
    }
  }, [isAuthenticated]);
  useEffect(() => {
    const eventName = PusherEventEnum.NOTIFICATION;
    if (user_specific_channel) {
      user_specific_channel?.bind(eventName, function (data) {
        if (data?.message) {
          setMyNotifications((e) => [data?.message, ...e]);
        }
      });
    }

    return () => {
      if (user_specific_channel) {
        user_specific_channel?.unbind(eventName);
      }
    };
  }, [user_specific_channel]);
  const dataHandlers = {
    getMyNotificationHandler: async (query: any) => {
      try {
        setMyNotificationLoading(true);
        let res = await getApi(apiUrl.notification.get_myNotifications, {
          ...query,
        });
        const data = res?.data;
        setIsFetchedAlready(true);
        setMyNotifications(data);
      } catch (err) {
        // setErrorState(true, err?.message);
      } finally {
        setMyNotificationLoading(false);
      }
    },
    async seenNotificationHandler(id: string) {
      try {
        await postApi(apiUrl.notification.post_seenNotification(id), {});
        let tempNotifications = [...myNotifications];
        let index = tempNotifications?.findIndex(
          (e) => e?.notification_id === id,
        );
        if (index > -1) {
          tempNotifications[index].status = 1;
        }
        setMyNotifications(tempNotifications);
      } catch (err) {
      } finally {
      }
    },
  };

  const contextValues = {
    isFetchedAlready,
    isMyNotificationLoading,
    myNotifications,
    getMyNotificationHandler: dataHandlers.getMyNotificationHandler,
    seenNotificationHandler: dataHandlers?.seenNotificationHandler,
  };

  return (
    <MyNotificationContext.Provider value={contextValues}>
      {children}
    </MyNotificationContext.Provider>
  );
};

export default DataContextProvider;
