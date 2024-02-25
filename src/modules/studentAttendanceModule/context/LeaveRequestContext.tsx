import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";

import {
  HandlerCallbackInterface,
  AttendanceInterface,
  ModuleDataContextInterface,
  LeaveRequestInterface,
} from "interfaces";
import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";

export const LeaveRequestContext = createContext<
  ModuleDataContextInterface<LeaveRequestInterface>
>({
  isLoading: false,
  lists: [],
  handlers: {
    getListsHandler(query?: any) {},
    editDetailsHandler(values, actions, callback) {},
  },
});

const LeaveRequestContextProvider = ({ children }) => {
  const { postApi, getApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [lists, setLists] = useState([]);

  const dataHandlers = {
    getListsHandler: async (query) => {
      try {
        setLoading(true);
        let res = await getApi(apiUrl.leaveRequest.get_lists, query);
        setLists(res?.data || []);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    editDetailsHandler: async (
      values,
      actions: FormikHelpers<LeaveRequestInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        const detailIndex = lists?.findIndex((e) => e?.id == values?.id);
        if (lists?.length > 0 && detailIndex > -1) {
          let tempLists = [...lists];
          tempLists[detailIndex].status = values?.status;
          tempLists[detailIndex].response = values?.response;
          setLists(tempLists);
        }
        let res: any = await postApi(
          apiUrl.leaveRequest.post_approve_decline(values?.id),
          values
        );
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, res?.message);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Validation error"
        );
      } finally {
        setLoadingState(false);
      }
    },
  };

  const contextValues = {
    isLoading,
    lists,
    handlers: dataHandlers,
  };

  return (
    <LeaveRequestContext.Provider value={contextValues}>
      {children}
    </LeaveRequestContext.Provider>
  );
};

export default LeaveRequestContextProvider;
