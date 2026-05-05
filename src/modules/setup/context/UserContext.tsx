import { createContext, useCallback, useMemo } from "react";
import { IAdminUser, ICallbackFunction, IContext, IPaginateData } from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";

export const UserContext = createContext<IContext<IPaginateData<IAdminUser>, IAdminUser>>({
  isLoading: false,
  lists: undefined,
  details: undefined,
  isDetailsLoading: false,

  async editHandler(payload, cb) {},
  async getDetailsHandler(id, query) {},
  async getListHandler(query) {},
  async toggleVisibility(id, visibilityStatus, cb) {},
});

export default function ContextProvider({ children }) {
  const {
    isLoading,
    isDetailsLoading,
    getDetailsHandler,
    details,
    getListHandler,
    lists,
    editHandler,
    toggleVisibilityHandler,
    saveHandler,
  } = useContextData();
  const getUserListHandler = useCallback(
    async (query: any) => getListHandler(ApiUrl.user.get_lists, query),
    [getListHandler]
  );
  const getUserDetailsHandler = useCallback(
    async (id: string, query?: Record<string, unknown>) =>
      getDetailsHandler(ApiUrl.user.get_details(id), query),
    [getDetailsHandler]
  );
  const editUserHandler = useCallback(
    async (payload: any, cb: ICallbackFunction) => {
      if (payload?._id) {
        return editHandler(ApiUrl.user.put_update, payload, cb);
      }
      return saveHandler(ApiUrl.user.post_save, payload, cb);
    },
    [editHandler, saveHandler]
  );
  const toggleUserVisibility = useCallback(
    async (id: string, visibilityStatus: boolean, cb: ICallbackFunction) =>
      toggleVisibilityHandler(ApiUrl.user.put_toggleVisibility(id, visibilityStatus), cb),
    [toggleVisibilityHandler]
  );

  const value = useMemo(
    () => ({
      isDetailsLoading,
      isLoading,
      lists,
      details,
      getListHandler: getUserListHandler,
      getDetailsHandler: getUserDetailsHandler,
      editHandler: editUserHandler,
      toggleVisibility: toggleUserVisibility,
    }),
    [
      details,
      editUserHandler,
      getUserDetailsHandler,
      getUserListHandler,
      isDetailsLoading,
      isLoading,
      lists,
      toggleUserVisibility,
    ]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
