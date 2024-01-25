import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { useConfirmHook } from "hooks";
import {
  HandlerCallbackInterface,
  ModuleDataContextInterface,
  UserLevelInterface,
  BusinessPermissionInterface,
} from "interfaces";

interface UserLevelContextInterface
  extends ModuleDataContextInterface<UserLevelInterface> {
  getPermissionHandler?(): Promise<BusinessPermissionInterface>;
  setPermissionDetailsHandler?(values, callback?: HandlerCallbackInterface);
}

export const UserLevelDataContext = createContext<UserLevelContextInterface>({
  isDetailsLoading: false,
  isLoading: false,
  lists: [],
  details: undefined,
  setPermissionDetailsHandler(values, callback?) {},
  getPermissionHandler: async (): Promise<any> => {
    return [];
  },
  handlers: {
    getListsHandler(query) {},
    getDetailsHandler(itemId) {},
    setPriorityHandler(values, callback) {},
    editDetailsHandler(values, actions, callback) {},
    deleteHandler(itemID, callback) {},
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

  const dataHandlers = {
    getPermissionHandler: async () => {
      try {
        let res = await getApi(ApiUrl.assignPermission.get_permissions);
        const data = res?.data;
        return data;
      } catch (err) {
        setErrorState(true, err?.message);
        return [];
      }
    },
    getListsHandler: async (query) => {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.userLevel.get_lists, {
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
    getDetailsHandler: async (itemId) => {
      try {
        setDetailsLoading(true);
        setDetails(undefined);
        let res = await getApi(ApiUrl.userLevel.get_details(itemId));

        let data = res?.data;
        data = {
          ...data,
          level_ids:
            typeof data?.level_ids == "string"
              ? JSON.parse(data?.level_ids)
              : data?.level_ids,
        };
        setDetails(data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    setPriorityHandler: async (values, callback: HandlerCallbackInterface) => {
      try {
        let res = await postApi(ApiUrl.userLevel.post_setPriority, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
      } catch (err) {
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
      }
    },
    setPermissionDetailsHandler: async (
      values,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        let res = await postApi(
          ApiUrl.assignPermission.post_setPermission,
          values
        );
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
      } catch (err) {
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    editDetailsHandler: async (
      values,
      actions: FormikHelpers<UserLevelInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(ApiUrl.userLevel.put_edit(isEdit), values);
          message = "User level updated successfully";
        } else {
          res = await postApi(ApiUrl.userLevel.post_add, values);
          message = "User level added successfully";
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
    deleteHandler: async (itemsID, callback: HandlerCallbackInterface) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this level?"
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.userLevel.delete(itemsID));
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "User level deleted successfully");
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
    setPermissionDetailsHandler: dataHandlers?.setPermissionDetailsHandler,
    getPermissionHandler: dataHandlers?.getPermissionHandler,
    handlers: dataHandlers,
  };

  return (
    <UserLevelDataContext.Provider value={contextValues}>
      {children}
    </UserLevelDataContext.Provider>
  );
};

export default DataContextProvider;
