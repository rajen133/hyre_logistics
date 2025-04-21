import { createContext } from "react";
import {
  ICallbackFunction,
  IConsignee,
  IContext,
  IPaginateData,
  IRating,
} from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";

export const RatingContext = createContext<
  IContext<IPaginateData<IRating>, IRating>
>({
  isLoading: false,
  lists: undefined,
  details: undefined,
  isDetailsLoading: false,

  async editHandler(payload, cb) {},
  async getListHandler(query) {},
  async deleteHandler(id, cb) {},
});

export default function ContextProvider({ children }) {
  const {
    isLoading,
    isDetailsLoading,
    details,
    getListHandler,
    lists,
    editHandler,
    saveHandler,
    deleteHandler,
  } = useContextData();
  const Handlers = {
    async getListHandler(query: any) {
      return getListHandler(ApiUrl.rating.get_lists);
    },
    async editHandler(payload: any, cb: ICallbackFunction) {
      return saveHandler(ApiUrl.rating.post_save, payload, cb);
    },
    async deleteHandler(id: string, cb: ICallbackFunction) {
      return deleteHandler(ApiUrl.rating.delete_remove(id), cb);
    },
  };
  return (
    <RatingContext.Provider
      value={{
        isDetailsLoading,
        isLoading,
        lists,
        details,
        ...Handlers,
      }}
    >
      {children}
    </RatingContext.Provider>
  );
}
