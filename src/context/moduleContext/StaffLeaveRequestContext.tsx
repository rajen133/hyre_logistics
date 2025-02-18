import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";

import {
  HandlerCallbackInterface,
  LeaveRequestInterface,
  LeaveRequestStatusEnum,
  ModuleDataContextInterface,
} from "interfaces";
import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";
import { useConfirmHook } from "hooks";
import moment from "moment/moment";

interface ContextProviderInterface
  extends ModuleDataContextInterface<LeaveRequestInterface> {
  declineApproveRequestHandler(
    id: string,
    payload: any,
    callback: HandlerCallbackInterface,
  ): Promise<any>;
}
export const StaffLeaveRequestContext = createContext<ContextProviderInterface>(
  {
    isLoading: false,
    lists: [],
    handlers: {
      getListsHandler(query?: any) {},
      editDetailsHandler(values, actions, callback) {},
      deleteHandler(itemID: string, callback): any {},
    },
    async declineApproveRequestHandler(
      id: string,
      payload: any,
      callback: HandlerCallbackInterface,
    ) {},
  },
);

const StaffLeaveRequestContextProvider = ({ children }) => {
  const { postApi, getApi, deleteApi, putApi } = Api();
  const { confirm } = useConfirmHook();
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [lists, setLists] = useState<LeaveRequestInterface[]>([]);

  const dataHandlers = {
    getListsHandler: async (query) => {
      try {
        setLoading(true);
        let res = await getApi(apiUrl.staffLeaveRequest.get_lists, query);
        setLists(res?.data || []);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    editDetailsHandler: async (
      values: any,
      actions: FormikHelpers<LeaveRequestInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);

        const res: any = await postApi(
          apiUrl.staffLeaveRequest.post_leave_request,
          values,
        );
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess({});
        }
        setSuccessState(true, res?.message);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string"
            ? err?.message
            : "Something went wrong",
        );
      } finally {
        setLoadingState(false);
      }
    },
    async declineApproveRequestHandler(
      id: string,
      payload: any,
      callback: HandlerCallbackInterface,
    ) {
      try {
        setLoadingState(true);
        const res: any = await putApi(
          apiUrl.staffLeaveRequest.put_approveDeclineRequest(id),
          payload,
        );
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess({});
        }
        setSuccessState(true, res?.message);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string"
            ? err?.message
            : "Something went wrong.",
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
          apiUrl.staffLeaveRequest.delete_leaveRequest(item_id),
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
    declineApproveRequestHandler: dataHandlers?.declineApproveRequestHandler,
  };

  return (
    <StaffLeaveRequestContext.Provider value={contextValues}>
      {children}
    </StaffLeaveRequestContext.Provider>
  );
};

export default StaffLeaveRequestContextProvider;
