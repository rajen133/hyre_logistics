import { createContext, useContext } from "react";
import { IBadge, ICallbackFunction, IContext, IPaginateData } from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";
import { OptionContext } from "context";

export const BadgeContext = createContext<
  IContext<IPaginateData<IBadge>, IBadge>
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
    toggleVisibilityHandler,
    saveHandler,
    deleteHandler,
  } = useContextData();
  const {
    handlers: { getBadgeOptions },
  } = useContext(OptionContext);
  const Handlers = {
    async getListHandler(query: any) {
      return getListHandler(ApiUrl.badge.get_lists, query);
    },
    async getDetailsHandler(id: string) {
      return getDetailsHandler(ApiUrl.badge.get_details(id));
    },

    async editHandler(payload: any, cb: ICallbackFunction) {
      if (payload?._id) {
        return editHandler(ApiUrl.badge.put_update, payload, {
          ...cb?.onError,
          onSuccess: async (res) => {
            await getBadgeOptions();
            typeof cb?.onSuccess == "function" && (await cb?.onSuccess(res));
          },
        });
      } else {
        return saveHandler(ApiUrl.badge.post_save, payload, {
          ...cb?.onError,
          onSuccess: async (res) => {
            await getBadgeOptions();
            typeof cb?.onSuccess == "function" && (await cb?.onSuccess(res));
          },
        });
      }
    },
    async toggleVisibility(
      id: string,
      visibilityStatus: boolean,
      cb: ICallbackFunction,
    ) {
      return toggleVisibilityHandler(
        ApiUrl.badge.put_toggleVisibility(id, visibilityStatus),
        cb,
      );
    },
    async deleteHandler(id: string, cb: ICallbackFunction) {
      return deleteHandler(ApiUrl.badge.delete_remove(id), {
        ...cb?.onError,
        onSuccess: async (res) => {
          await getBadgeOptions();
          typeof cb?.onSuccess == "function" && (await cb?.onSuccess(res));
        },
      });
    },
  };
  return (
    <BadgeContext.Provider
      value={{
        isDetailsLoading,
        isLoading,
        lists,
        details,
        ...Handlers,
      }}
    >
      {children}
    </BadgeContext.Provider>
  );
}
