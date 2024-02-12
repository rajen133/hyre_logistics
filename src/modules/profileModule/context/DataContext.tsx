import React, { useContext, createContext } from "react";

import { Outlet } from "react-router-dom";

import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";
import { HandlerCallbackInterface } from "interfaces";

export const DataContext = createContext({
  editUserPreferenceHandler: (values, callback: HandlerCallbackInterface) => {},
});

export default function DataContextProvider() {
  const { postApi } = Api();
  const { handlers } = useContext(AppContext);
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
    editUserPreferenceHandler,
  };
  return (
    <DataContext.Provider value={contextValue}>
      <Outlet />
    </DataContext.Provider>
  );
}
