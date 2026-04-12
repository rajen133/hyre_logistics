import { createContext, useContext } from "react";
import { ICallbackFunction, IContext, IPaginateData, IVendor } from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";
import { OptionContext } from "./OptionContext";

export const VendorContext = createContext<
  IContext<IPaginateData<IVendor>, IVendor> & {
    currentPage?: number;
    updateDomainHandler: (id: string, slug: string, cb: ICallbackFunction) => Promise<void>;
  }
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
  async updateDomainHandler(id, slug, cb) {},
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
    handlers: { getVendorOptions },
  } = useContext(OptionContext);
  const Handlers = {
    async getListHandler(query: any) {
      return getListHandler(ApiUrl.vendor.get_lists, query);
    },
    async getDetailsHandler(id: string) {
      return getDetailsHandler(ApiUrl.vendor.get_details(id));
    },

    async editHandler(payload: any, cb: ICallbackFunction) {
      if (payload?._id) {
        return editHandler(ApiUrl.vendor.put_update, payload, {
          ...cb?.onError,
          onSuccess: async (res) => {
            await getVendorOptions();
            typeof cb?.onSuccess == "function" && (await cb?.onSuccess(res));
          },
        });
      } else {
        return saveHandler(ApiUrl.vendor.post_save, payload, {
          ...cb?.onError,
          onSuccess: async (res) => {
            await getVendorOptions();
            typeof cb?.onSuccess == "function" && (await cb?.onSuccess(res));
          },
        });
      }
    },
    async toggleVisibility(id: string, visibilityStatus: boolean, cb: ICallbackFunction) {
      return toggleVisibilityHandler(ApiUrl.vendor.put_toggleVisibility(id, visibilityStatus), cb);
    },
    async deleteHandler(id: string, cb: ICallbackFunction) {
      return deleteHandler(ApiUrl.vendor.delete_remove(id), {
        ...cb?.onError,
        onSuccess: async (res) => {
          await getVendorOptions();
          typeof cb?.onSuccess == "function" && (await cb?.onSuccess(res));
        },
      });
    },
    async updateDomainHandler(id: string, slug: string, cb: ICallbackFunction) {
      return editHandler(ApiUrl.vendor.put_updateDomain(id), { slug }, cb);
    },
  };
  return (
    <VendorContext.Provider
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
    </VendorContext.Provider>
  );
}
