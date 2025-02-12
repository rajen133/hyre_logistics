import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";

import {
  HandlerCallbackInterface,
  ModuleDataContextInterface,
  LeaveRequestInterface,
} from "interfaces";
import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";
import moment from "moment";
import { string } from "yup";
import { useConfirmHook } from "hooks";
interface ContextProviderInterface
  extends ModuleDataContextInterface<LeaveRequestInterface> {
  createLeaveRequestHandler(
    values: any,
    callback?: HandlerCallbackInterface,
  ): any;
}
export const StudentLeaveRequestContext =
  createContext<ContextProviderInterface>({
    isLoading: false,
    lists: [],
    handlers: {
      getListsHandler(query?: any) {},
      editDetailsHandler(values, actions, callback) {},
      deleteHandler(
        itemID: string,
        callback?: HandlerCallbackInterface,
      ): any {},
    },
    createLeaveRequestHandler(values, callback): any {},
  });

const LeaveRequestContextProvider = ({ children }) => {
  const { postApi, getApi, deleteApi } = Api();
  const {
    state: { profileDetails },
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [lists, setLists] = useState([]);
  const { confirm } = useConfirmHook();

  const dataHandlers = {
    getListsHandler: async (query) => {
      try {
        setLoading(true);
        let res = await getApi(apiUrl.studentLeaveRequest.get_lists, query);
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
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        const detailIndex = lists?.findIndex((e) => e?.id == values?.id);
        if (lists?.length > 0 && detailIndex > -1) {
          let tempLists = [...lists];
          tempLists[detailIndex].status = values?.status;
          tempLists[detailIndex].response = values?.response;
          tempLists[detailIndex].approved = {
            name: profileDetails?.name,
            approved_on: moment().format("YYYY-MM-DD"),
          };
          setLists(tempLists);
        }
        let res: any = await postApi(
          apiUrl.studentLeaveRequest.post_approve_decline(values?.id),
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
    createLeaveRequestHandler: async (
      values: any,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        let apiCalls = values?.map((e) => {
          return postApi(apiUrl.studentLeaveRequest.post_leave_request, e);
        });
        await Promise.all(apiCalls);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess("");
        }
        setSuccessState(true, "Requested successfully.");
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
      item_id: string,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this?",
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(
          apiUrl.studentLeaveRequest.delete_leaveRequest(item_id),
        );

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Deleted successfully");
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
    lists,
    handlers: dataHandlers,
    createLeaveRequestHandler: dataHandlers?.createLeaveRequestHandler,
  };

  return (
    <StudentLeaveRequestContext.Provider value={contextValues}>
      {children}
    </StudentLeaveRequestContext.Provider>
  );
};

export default LeaveRequestContextProvider;
