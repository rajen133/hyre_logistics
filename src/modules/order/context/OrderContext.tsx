import { createContext } from "react";
import {
  IBidding,
  ICallbackFunction,
  IContext,
  ICourierRate,
  IFreightCharge,
  IPaginateData,
} from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";
import { Api } from "services";

interface IOrderContext
  extends IContext<IPaginateData<ICourierRate>, ICourierRate> {
  isBiddingLoading: boolean;
  biddingLists: Partial<IBidding>[];
  getBiddingHandler(
    srcCountry: string,
    destCountry: string,
    weight: number,
  ): Promise<any>;
  getBillDetailsHandler(query?: any): Promise<Partial<IFreightCharge>>;
  requestOrderHandler?(payload: any, cb?: ICallbackFunction): Promise<void>;
}

export const OrderContext = createContext<IOrderContext>({
  isLoading: false,
  lists: undefined,
  details: undefined,
  isDetailsLoading: false,
  biddingLists: [],
  isBiddingLoading: false,
  async getBiddingHandler(srcCountry, destCountry, weight) {},
  async editHandler(payload, cb) {},
  async requestOrderHandler(payload, cb) {},
  async getDetailsHandler(id) {},
  async getListHandler(query) {},
  async toggleVisibility(id, visibilityStatus, cb) {},
  async deleteHandler(id, cb) {},
  async getBillDetailsHandler() {
    return {};
  },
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
  const { getApi } = Api();

  const {
    isLoading: isBiddingLoading,
    getListHandler: getBiddingHandler,
    lists: biddingLists,
  } = useContextData();
  const Handlers = {
    async getListHandler(query: any) {
      return getListHandler(ApiUrl.courierRate.get_lists(query?.vendor));
    },
    async getBillDetailsHandler(query?: any) {
      try {
        const res = await getApi(
          ApiUrl.userOrder.get_calculateCourierRate,
          query,
        );
        return res?.data;
      } catch (err) {
        return {};
      }
    },
    async getBiddingHandler(
      srcCountry: string,
      destCountry: string,
      weight: number,
    ) {
      return getBiddingHandler(
        ApiUrl.userOrder.get_bidList(srcCountry, destCountry, weight),
      );
    },
    async getDetailsHandler(id: string) {
      return getDetailsHandler(ApiUrl.courierRate.get_details(id));
    },

    async editHandler(payload: any, cb: ICallbackFunction) {
      if (payload?._id) {
        return editHandler(ApiUrl.courierRate.put_update, payload, cb);
      } else {
        return saveHandler(ApiUrl.courierRate.post_save, payload, cb);
      }
    },
    async requestOrderHandler(payload: any, cb: ICallbackFunction) {
      return saveHandler(ApiUrl.userOrder.post_requestOrder, payload, cb);
    },

    async toggleVisibility(
      id: string,
      visibilityStatus: boolean,
      cb: ICallbackFunction,
    ) {
      return toggleVisibilityHandler(
        ApiUrl.courierRate.put_toggleVisibility(id, visibilityStatus),
        cb,
      );
    },
    async deleteHandler(id: string, cb: ICallbackFunction) {
      return deleteHandler(ApiUrl.courierRate.delete_remove(id), cb);
    },
  };
  return (
    <OrderContext.Provider
      value={{
        isDetailsLoading,
        isLoading,
        lists,
        details,
        isBiddingLoading,
        biddingLists,
        ...Handlers,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}
