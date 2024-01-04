import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { EventInterface, HandlerCallbackInterface } from "interfaces";
import { useConfirmHook } from "hooks";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  eventsDetails: EventInterface;
  events: EventInterface[];
  handlers: {
    getEventHandler(query: any);
    getEventDetailsHandler(itemID: string);
    editEventHandler(
      values,
      actions?: FormikHelpers<EventInterface>,
      callback?: HandlerCallbackInterface
    );
    deleteEventHandler(itemID: string, callback?: HandlerCallbackInterface);
  };
}

export const EventContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  events: [],
  eventsDetails: undefined,
  isLoading: false,
  handlers: {
    getEventHandler(query) {},
    getEventDetailsHandler(itemID) {},
    editEventHandler(values, actions, callback) {},
    deleteEventHandler(itemID, callback) {},
  },
});

const DataContextProvider = () => {
  const { getApi, postApi, putApi, deleteApi } = Api();
  const { confirm } = useConfirmHook();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);

  const [events, setEvents] = useState([]);
  const [eventsDetails, setEventDetails] = useState();

  const dataHandlers = {
    async getEventHandler(query) {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.events.get_lists, query);
        let data = res?.data;
        setEvents(data);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Cannot get details"
        );
      } finally {
        setLoading(false);
      }
    },
    async getEventDetailsHandler(itemID: string) {
      try {
        setDetailsLoading(true);
        let res = await getApi(ApiUrl.events.get_details(itemID));
        let data = res?.data;
        setEventDetails(data);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Cannot get details"
        );
      } finally {
        setDetailsLoading(false);
      }
    },
    editEventHandler: async (
      values,
      actions: FormikHelpers<EventInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(ApiUrl.events.put_edit(isEdit), values);
          message = "Event updated successfully";
        } else {
          res = await postApi(ApiUrl.events.post_add, values);
          message = "Event added successfully";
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
    deleteEventHandler: async (
      itemsID: string,
      callback: HandlerCallbackInterface
    ) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this item ?"
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.events.delete(itemsID));

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Event deleted successfully");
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
    events,
    isDetailsLoading,
    eventsDetails,
    handlers: dataHandlers,
  };

  return (
    <EventContext.Provider value={contextValues}>
      <Outlet />
    </EventContext.Provider>
  );
};

export default DataContextProvider;
