import React, { useContext, createContext } from "react";

import { Outlet } from "react-router-dom";

import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";
import { useConfirmHook } from "hooks";
import { HandlerCallbackInterface } from "interfaces";

export const DataContext = createContext({
  changePasswordHandler: (values) => {},
  editUserPreferenceHandler: (values, callback: HandlerCallbackInterface) => {},
});

export default function DataContextProvider() {
  const { postApi } = Api();
  const { handlers } = useContext(AppContext);
  const { confirm } = useConfirmHook();
  const changePasswordHandler = async (values) => {
    try {
      handlers?.setLoadingState(true);
      const isConfirm = await confirm("Do you want to change your password?");
      if (!isConfirm) {
        return;
      }
      await postApi(apiUrl.auth.post_changePassword, values);
      handlers?.logoutHandler();
    } catch (error) {
      handlers?.setErrorState(true, error?.error?.message || error?.message);
    } finally {
      handlers?.setLoadingState(false);
    }
  };
  const editUserPreferenceHandler = async (
    values,
    callback: HandlerCallbackInterface
  ) => {
    try {
      handlers?.setLoadingState(true);
      const res = await postApi(apiUrl.auth.post_preference, values);
      handlers?.setSuccessState(true, "Preference configured successfully");

      if (callback?.onSuccess) {
        callback?.onSuccess(res?.data);
      }
    } catch (error) {
      handlers?.setErrorState(true, error?.error?.message || error?.message);
    } finally {
      handlers?.setLoadingState(false);
    }
  };

  let contextValue = {
    changePasswordHandler,
    editUserPreferenceHandler,
  };
  return (
    <DataContext.Provider value={contextValue}>
      <Outlet />
    </DataContext.Provider>
  );
}
