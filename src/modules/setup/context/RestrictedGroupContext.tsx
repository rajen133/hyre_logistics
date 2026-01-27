import { createContext, useContext } from "react";
import {
  ICallbackFunction,
  IContext,
  IPaginateData,
  IRestrictedGroup,
  IRestrictedItem,
} from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";
import { OptionContext } from "context";

interface IRestrictedGroupContext
  extends IContext<IPaginateData<IRestrictedGroup>, IRestrictedGroup> {
  items?: IRestrictedItem[];
  isItemsLoading?: boolean;
  itemsMeta?: IPaginateData<IRestrictedItem> | IRestrictedItem[];
  getItemsHandler(groupId: string, query?: any): Promise<void>;
  createItemHandler(
    groupId: string,
    payload: any,
    cb?: ICallbackFunction,
  ): Promise<void>;
  editItemHandler(payload: any, cb?: ICallbackFunction): Promise<void>;
  deleteItemHandler(id: string, cb?: ICallbackFunction): Promise<void>;
}

export const RestrictedGroupContext = createContext<IRestrictedGroupContext>({
  isLoading: false,
  lists: undefined,
  details: undefined,
  isDetailsLoading: false,
  items: [],
  isItemsLoading: false,
  itemsMeta: undefined,
  async editHandler(payload, cb) {},
  async getDetailsHandler(id) {},
  async getListHandler(query) {},
  async deleteHandler(id, cb) {},
  async getItemsHandler(groupId) {},
  async createItemHandler(groupId, payload, cb) {},
  async editItemHandler(payload, cb) {},
  async deleteItemHandler(id, cb) {},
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
    currentPage,
  } = useContextData();
  const itemsContext = useContextData();
  const {
    handlers: { getRestrictedGroupOptions },
  } = useContext(OptionContext);

  const Handlers = {
    async getListHandler(query: any) {
      return getListHandler(ApiUrl.restrictedGroup.get_lists, query);
    },
    async getDetailsHandler(id: string) {
      return getDetailsHandler(ApiUrl.restrictedGroup.get_details(id));
    },
    async editHandler(payload: any, cb: ICallbackFunction) {
      if (payload?._id) {
        return editHandler(
          ApiUrl.restrictedGroup.put_update(payload?._id),
          payload,
          {
            ...cb?.onError,
            onSuccess: async (res) => {
              await getRestrictedGroupOptions();
              typeof cb?.onSuccess == "function" && (await cb?.onSuccess(res));
            },
          },
        );
      }
      return saveHandler(ApiUrl.restrictedGroup.post_save, payload, {
        ...cb?.onError,
        onSuccess: async (res) => {
          await getRestrictedGroupOptions();
          typeof cb?.onSuccess == "function" && (await cb?.onSuccess(res));
        },
      });
    },
    async deleteHandler(id: string, cb: ICallbackFunction) {
      return deleteHandler(ApiUrl.restrictedGroup.delete_remove(id), {
        ...cb?.onError,
        onSuccess: async (res) => {
          await getRestrictedGroupOptions();
          typeof cb?.onSuccess == "function" && (await cb?.onSuccess(res));
        },
      });
    },
    async getItemsHandler(groupId: string, query?: any) {
      return itemsContext.getListHandler(
        ApiUrl.restrictedGroup.get_items(groupId),
        query,
      );
    },
    async createItemHandler(
      groupId: string,
      payload: any,
      cb?: ICallbackFunction,
    ) {
      return itemsContext.saveHandler(
        ApiUrl.restrictedGroup.post_items(groupId),
        payload,
        cb,
      );
    },
    async editItemHandler(payload: any, cb?: ICallbackFunction) {
      return itemsContext.editHandler(
        ApiUrl.restrictedItem.put_update(payload?._id),
        payload,
        cb,
      );
    },
    async deleteItemHandler(id: string, cb?: ICallbackFunction) {
      return itemsContext.deleteHandler(ApiUrl.restrictedItem.delete_remove(id), cb);
    },
  };

  const items =
    (itemsContext?.lists?.docs as IRestrictedItem[]) ||
    (itemsContext?.lists as IRestrictedItem[]) ||
    [];

  return (
    <RestrictedGroupContext.Provider
      value={{
        isDetailsLoading,
        isLoading,
        lists,
        details,
        currentPage,
        items,
        isItemsLoading: itemsContext.isLoading,
        itemsMeta: itemsContext.lists,
        ...Handlers,
      }}
    >
      {children}
    </RestrictedGroupContext.Provider>
  );
}
