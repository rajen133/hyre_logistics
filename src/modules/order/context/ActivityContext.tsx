import { createContext } from "react";
import {
  ICallbackFunction,
  IContext,
  IPaginateData,
  IActivity,
} from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";

export const ActivityContext = createContext<
  IContext<IPaginateData<IActivity>, IActivity>
>({
  isLoading: false,
  lists: undefined,
  details: undefined,
  isDetailsLoading: false,
  async editHandler(payload, cb) {},
  async getDetailsHandler(id) {},
  async getListHandler(query) {},
  async toggleVisibility(id, visibilityStatus, cb) {},
  async deleteHandler(id, cb) {},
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
    saveHandler,
    deleteHandler,
  } = useContextData();

  const Handlers = {
    async getListHandler(query: any) {
      return getListHandler(ApiUrl.activity.get_list, query);
    },

    async getDetailsHandler(id: string) {
      return getDetailsHandler(ApiUrl.activity.get_details(id));
    },

    async editHandler(payload: any, cb: ICallbackFunction) {
      if (payload?._id) {
        return editHandler(ApiUrl.courierRate.put_update, payload, cb);
      } else {
        return saveHandler(ApiUrl.courierRate.post_save, payload, cb);
      }
    },

    async deleteHandler(id: string, cb: ICallbackFunction) {
      return deleteHandler(ApiUrl.courierRate.delete_remove(id), cb);
    },
  };
  return (
    <ActivityContext.Provider
      value={{
        isDetailsLoading,
        isLoading,
        lists,
        details,
        ...Handlers,
      }}
    >
      {children}
    </ActivityContext.Provider>
  );
}
