import { createContext } from "react";
import {
  CarrierInterface,
  ICallbackFunction,
  IContext,
  IPaginateData,
} from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";

export const CarrierContext = createContext<
  IContext<IPaginateData<CarrierInterface>, CarrierInterface>
>({
  isLoading: false,
  lists: undefined,
  details: undefined,
  isDetailsLoading: false,
  currentPage: 1,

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
  const Handlers = {
    async getListHandler(query: any) {
      return getListHandler(ApiUrl.carrier.get_lists, {
        ...query,
        havePagination: true,
      });
    },
    async getDetailsHandler(id: string) {
      return getDetailsHandler(ApiUrl.carrier.get_details(id));
    },

    async editHandler(payload: any, cb: ICallbackFunction) {
      if (payload?._id) {
        return editHandler(ApiUrl.carrier.put_update, payload, {
          ...cb?.onError,
          onSuccess: async (res) => {
            typeof cb?.onSuccess == "function" && (await cb?.onSuccess(res));
          },
        });
      } else {
        return saveHandler(ApiUrl.carrier.post_save, payload, {
          ...cb?.onError,
          onSuccess: async (res) => {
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
        ApiUrl.carrier.put_toggleVisibility(id, visibilityStatus),
        cb,
      );
    },
    async deleteHandler(id: string, cb: ICallbackFunction) {
      return deleteHandler(ApiUrl.carrier.delete_remove(id), {
        ...cb?.onError,
        onSuccess: async (res) => {
          typeof cb?.onSuccess == "function" && (await cb?.onSuccess(res));
        },
      });
    },
  };
  return (
    <CarrierContext.Provider
      value={{
        isDetailsLoading,
        isLoading,
        lists,
        currentPage,
        details,
        ...Handlers,
      }}
    >
      {children}
    </CarrierContext.Provider>
  );
}
