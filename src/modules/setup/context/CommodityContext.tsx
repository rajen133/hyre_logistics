import { createContext, useContext } from "react";
import { ICallbackFunction, ICommodity, IContext, IPaginateData } from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";
import { OptionContext } from "context";

export const CommodityContext = createContext<IContext<IPaginateData<ICommodity>, ICommodity>>({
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
    currentPage,
    editHandler,
    toggleVisibilityHandler,
    saveHandler,
    deleteHandler,
  } = useContextData();
  const {
    handlers: { getCommodityOptions },
  } = useContext(OptionContext);
  const Handlers = {
    async getListHandler(query: any) {
      return getListHandler(ApiUrl.commodity.get_lists, query);
    },
    async getDetailsHandler(id: string) {
      return getDetailsHandler(ApiUrl.commodity.get_details(id));
    },

    async editHandler(payload: any, cb: ICallbackFunction) {
      if (payload?._id) {
        return editHandler(ApiUrl.commodity.put_update, payload, {
          onError: cb?.onError,
          onSuccess: async (res) => {
            await getCommodityOptions();
            typeof cb?.onSuccess == "function" && (await cb?.onSuccess(res));
          },
        });
      } else {
        return saveHandler(ApiUrl.commodity.post_save, payload, {
          onError: cb?.onError,
          onSuccess: async (res) => {
            await getCommodityOptions();
            typeof cb?.onSuccess == "function" && (await cb?.onSuccess(res));
          },
        });
      }
    },
    async toggleVisibility(id: string, visibilityStatus: boolean, cb: ICallbackFunction) {
      return toggleVisibilityHandler(
        ApiUrl.commodity.put_toggleVisibility(id, visibilityStatus),
        cb
      );
    },
    async deleteHandler(id: string, cb: ICallbackFunction) {
      return deleteHandler(ApiUrl.commodity.delete_remove(id), {
        onError: cb?.onError,
        onSuccess: async (res) => {
          await getCommodityOptions();
          typeof cb?.onSuccess == "function" && (await cb?.onSuccess(res));
        },
      });
    },
  };
  return (
    <CommodityContext.Provider
      value={{
        isDetailsLoading,
        isLoading,
        lists,
        details,
        currentPage,
        ...Handlers,
      }}
    >
      {children}
    </CommodityContext.Provider>
  );
}
