import { createContext } from "react";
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
  const Handlers = {
    async getListHandler(query: any) {
      return getListHandler(ApiUrl.user.get_lists, query);
    },
    async getDetailsHandler(id: string, query?: Record<string, unknown>) {
      return getDetailsHandler(ApiUrl.user.get_details(id), query);
    },

    async editHandler(payload: any, cb: ICallbackFunction) {
      if (payload?._id) {
        return editHandler(ApiUrl.user.put_update, payload, cb);
      } else {
        return saveHandler(ApiUrl.user.post_save, payload, cb);
      }
    },
    async toggleVisibility(id: string, visibilityStatus: boolean, cb: ICallbackFunction) {
      return toggleVisibilityHandler(ApiUrl.user.put_toggleVisibility(id, visibilityStatus), cb);
    },
  };
  return (
    <UserContext.Provider
      value={{
        isDetailsLoading,
        isLoading,
        lists,
        details,
        ...Handlers,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
