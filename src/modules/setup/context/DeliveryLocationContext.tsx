import { createContext, useContext } from "react";
import { ICallbackFunction, IContext, IDeliveryLocation, IPaginateData } from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";
import { OptionContext, useAppContext } from "context";
import { Api } from "services";

type DeliveryLocationContextType = IContext<
  IPaginateData<IDeliveryLocation> | IDeliveryLocation[],
  IDeliveryLocation
> & {
  updatePositionHandler(id: string, position: number, cb?: ICallbackFunction): Promise<void>;
  bulkUpdatePositionHandler(
    updates: { _id: string; position: number }[],
    cb?: ICallbackFunction
  ): Promise<void>;
};

export const DeliveryLocationContext = createContext<DeliveryLocationContextType>({
  isLoading: false,
  lists: undefined,
  details: undefined,
  isDetailsLoading: false,

  async editHandler(payload, cb) {},
  async getDetailsHandler(id) {},
  async getListHandler(query) {},
  async toggleVisibility(id, visibilityStatus, cb) {},
  async deleteHandler(id, cb) {},
  async updatePositionHandler(id, position, cb) {},
  async bulkUpdatePositionHandler(updates, cb) {},
});

export default function ContextProvider({ children }) {
  const {
    handler: { setError, setSuccess, withLoading },
  } = useAppContext();
  const { putApi } = Api();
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
    handlers: { getDeliveryLocationOptions },
  } = useContext(OptionContext);

  const handlers = {
    async getListHandler(query: Record<string, unknown>) {
      return getListHandler(ApiUrl.deliveryLocation.get_lists, query);
    },
    async getDetailsHandler(id: string) {
      return getDetailsHandler(ApiUrl.deliveryLocation.get_details(id));
    },
    async editHandler(payload: Record<string, unknown>, cb: ICallbackFunction) {
      const action = payload?._id ? editHandler : saveHandler;
      const url = payload?._id
        ? ApiUrl.deliveryLocation.put_update
        : ApiUrl.deliveryLocation.post_save;
      return action(url, payload, {
        ...cb?.onError,
        onSuccess: async (res) => {
          await getDeliveryLocationOptions();
          if (typeof cb?.onSuccess === "function") {
            await cb.onSuccess(res);
          }
        },
      });
    },
    async toggleVisibility(id: string, visibilityStatus: boolean, cb: ICallbackFunction) {
      return toggleVisibilityHandler(
        ApiUrl.deliveryLocation.put_toggleVisibility(id, visibilityStatus),
        cb
      );
    },
    async deleteHandler(id: string, cb: ICallbackFunction) {
      return deleteHandler(ApiUrl.deliveryLocation.delete_remove(id), {
        ...cb?.onError,
        onSuccess: async (res) => {
          await getDeliveryLocationOptions();
          if (typeof cb?.onSuccess === "function") {
            await cb.onSuccess(res);
          }
        },
      });
    },
    async updatePositionHandler(id: string, position: number, cb?: ICallbackFunction) {
      return editHandler(ApiUrl.deliveryLocation.put_updatePosition(id), { position }, cb);
    },
    async bulkUpdatePositionHandler(
      updates: { _id: string; position: number }[],
      cb?: ICallbackFunction
    ) {
      try {
        await withLoading(async () => {
          const res = await putApi(ApiUrl.deliveryLocation.put_bulkUpdatePosition, { updates });
          setSuccess("Positions updated successfully");
          if (typeof cb?.onSuccess === "function") {
            await cb.onSuccess(res?.data);
          }
        });
      } catch (err) {
        setError(err?.message || "Failed to update positions");
        if (typeof cb?.onError === "function") {
          await cb.onError(err);
        }
      }
    },
  };

  return (
    <DeliveryLocationContext.Provider
      value={{
        isDetailsLoading,
        isLoading,
        lists,
        details,
        ...handlers,
      }}
    >
      {children}
    </DeliveryLocationContext.Provider>
  );
}
