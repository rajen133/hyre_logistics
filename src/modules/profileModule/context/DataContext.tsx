import React, { useContext } from "react";
import { createContext } from "react";
import { Outlet } from "react-router-dom";
import { apiUrl } from "utils";
import { Api } from "services";
import { AppContext } from "context";
import { useConfirmHook } from "hooks";

export const DataContext = createContext({
  changePasswordHandler: (values) => {},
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

  let contextValue = {
    changePasswordHandler,
  };
  return (
    <DataContext.Provider value={contextValue}>
      <Outlet />
    </DataContext.Provider>
  );
}
