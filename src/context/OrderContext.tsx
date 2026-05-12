import { createContext, useCallback, useMemo } from "react";
import {
  IBidding,
  ICallbackFunction,
  IContext,
  IFreightCharge,
  IOrder,
  IPaginateData,
  PackageStatusEnum,
} from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";
import { Api } from "services";

interface IOrderContext extends IContext<IPaginateData<IOrder>, IOrder> {
  isBiddingLoading: boolean;
  isWaybillDetailsLoading: boolean;
  biddingLists: Partial<IBidding>[];
  waybillDetails?: IOrder;
  getWaybillDetails(waybill: string, cb?: ICallbackFunction): Promise<void>;
  getBiddingHandler(
    srcCountry: string,
    destCountry: string,
    weight: number,
    query?: Record<string, unknown>
  ): Promise<any>;
  getBillDetailsHandler(query?: any): Promise<Partial<IFreightCharge>>;
  requestOrderHandler?(payload: any, cb?: ICallbackFunction): Promise<void>;
  receiveCashPayment?(payload: any, cb?: ICallbackFunction): Promise<void>;
  createFITOrderHandler?(payload: any, cb?: ICallbackFunction): Promise<void>;
  processOrderAction?(
    id: string,
    status: PackageStatusEnum,
    payload: any,
    cb?: ICallbackFunction
  ): Promise<void>;
}

export const OrderContext = createContext<IOrderContext>({
  isLoading: false,
  lists: undefined,
  details: undefined,
  isDetailsLoading: false,
  biddingLists: [],
  isBiddingLoading: false,
  isWaybillDetailsLoading: false,
  waybillDetails: undefined,
  currentPage: 1,
  async getWaybillDetails(waybill) {},
  async getBiddingHandler(srcCountry, destCountry, weight, query) {},
  async editHandler(payload, cb) {},
  async requestOrderHandler(payload, cb) {},
  async getDetailsHandler(id) {},
  async getListHandler(query) {},
  async toggleVisibility(id, visibilityStatus, cb) {},
  async deleteHandler(id, cb) {},
  async receiveCashPayment(payload, cb) {},
  async getBillDetailsHandler() {
    return {};
  },
  async processOrderAction(id, status, payload, cb) {},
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
    currentPage,
    setLists: setOrderLists,
  } = useContextData();
  const {
    isDetailsLoading: isWaybillDetailsLoading,
    getPublicDetailsHandler: getWaybillDetails,
    details: waybillDetails,
  } = useContextData();
  const { getApi } = Api();

  const {
    isLoading: isBiddingLoading,
    getListHandler: getBiddingHandler,
    lists: biddingLists,
  } = useContextData();
  const getOrderListHandler = useCallback(
    async (query: any) => {
      return getListHandler(ApiUrl.package.get_list, {
        ...query,
        havePagination: true,
      });
    },
    [getListHandler]
  );

  const getWaybillDetailsHandler = useCallback(
    async (waybill: string, cb?: ICallbackFunction) => {
      return getWaybillDetails(ApiUrl.package.get_wayBillDetails(waybill), undefined, cb, {
        hideError: true,
      });
    },
    [getWaybillDetails]
  );

  const getBillDetailsHandler = useCallback(
    async (query?: any) => {
      try {
        const res = await getApi(ApiUrl.userOrder.get_calculateCourierRate, query);
        return res?.data;
      } catch (err) {
        return {};
      }
    },
    [getApi]
  );

  const getBiddingListHandler = useCallback(
    async (
      srcCountry: string,
      destCountry: string,
      weight: number,
      query?: Record<string, unknown>
    ) => {
      return getBiddingHandler(
        ApiUrl.userOrder.get_bidList(srcCountry, destCountry, weight),
        query
      );
    },
    [getBiddingHandler]
  );

  const getOrderDetailsHandler = useCallback(
    async (id: string) => {
      return getDetailsHandler(
        ApiUrl.package.get_details(id),
        undefined,
        {
          onSuccess: async (res: IOrder) => {
            const tempData: IOrder[] = [...(lists?.docs || [])];
            const detailsIndex = tempData?.findIndex((e) => e?._id === res?._id);
            if (detailsIndex === -1) return;
            tempData[detailsIndex].status = res?.status;
            setOrderLists((prev) => {
              if (!prev) {
                return prev;
              }

              return {
                ...prev,
                docs: tempData,
              };
            });
          },
        },
        {
          hideErrorStatusCodes: [404],
        }
      );
    },
    [getDetailsHandler, lists?.docs, setOrderLists]
  );

  const editOrderHandler = useCallback(
    async (payload: any, cb: ICallbackFunction) => {
      if (payload?._id) {
        return editHandler(ApiUrl.package.put_edit(payload?._id), payload, cb);
      }
      return saveHandler(ApiUrl.courierRate.post_save, payload, cb);
    },
    [editHandler, saveHandler]
  );

  const createFITOrderHandler = useCallback(
    async (payload: any, cb: ICallbackFunction) => {
      return saveHandler(ApiUrl.package.post_fit, payload, cb);
    },
    [saveHandler]
  );

  const receiveCashPaymentHandler = useCallback(
    async (payload: any, cb: ICallbackFunction) => {
      return editHandler(ApiUrl.package.put_receiveCashPayment(payload?._id), payload, cb);
    },
    [editHandler]
  );

  const requestOrderHandler = useCallback(
    async (payload: any, cb: ICallbackFunction) => {
      return saveHandler(ApiUrl.userOrder.post_requestOrder, payload, cb);
    },
    [saveHandler]
  );

  const processOrderActionHandler = useCallback(
    async (id: string, status: PackageStatusEnum, payload: any, cb?: ICallbackFunction) => {
      const url = (() => {
        switch (status) {
          case PackageStatusEnum.SHIPMENT_ACCEPTED_HYRE:
            return ApiUrl.package.put_accept(id);
          case PackageStatusEnum.SHIPMENT_ACCEPTED_VENDOR:
            return ApiUrl.package.put_accept(id);
          case PackageStatusEnum.REJECTED_VENDOR:
            return ApiUrl.package.put_reject(id);
          case PackageStatusEnum.CANCELLED:
            return ApiUrl.package.put_reject(id);
          case PackageStatusEnum.REJECTED_HYRE:
            return ApiUrl.package.put_reject(id);
          case PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN:
            return ApiUrl.package.put_assignPickup(id);
          case PackageStatusEnum.SHIPMENT_DELIVERED:
            return ApiUrl.package.put_markDelivered(id);
          default:
            return ApiUrl.package.put_changeStatus(id);
        }
      })();
      return editHandler(url, payload, cb);
    },
    [editHandler]
  );

  const toggleVisibility = useCallback(
    async (id: string, visibilityStatus: boolean, cb: ICallbackFunction) => {
      return toggleVisibilityHandler(
        ApiUrl.courierRate.put_toggleVisibility(id, visibilityStatus),
        cb
      );
    },
    [toggleVisibilityHandler]
  );

  const deleteOrderHandler = useCallback(
    async (id: string, cb: ICallbackFunction) => {
      return deleteHandler(ApiUrl.courierRate.delete_remove(id), cb);
    },
    [deleteHandler]
  );

  const value = useMemo(
    () => ({
      isWaybillDetailsLoading,
      waybillDetails,
      isDetailsLoading,
      isLoading,
      lists,
      currentPage,
      details,
      isBiddingLoading,
      biddingLists,
      getWaybillDetails: getWaybillDetailsHandler,
      getBiddingHandler: getBiddingListHandler,
      getBillDetailsHandler,
      getDetailsHandler: getOrderDetailsHandler,
      getListHandler: getOrderListHandler,
      editHandler: editOrderHandler,
      createFITOrderHandler,
      receiveCashPayment: receiveCashPaymentHandler,
      requestOrderHandler,
      processOrderAction: processOrderActionHandler,
      toggleVisibility,
      deleteHandler: deleteOrderHandler,
    }),
    [
      biddingLists,
      createFITOrderHandler,
      currentPage,
      deleteOrderHandler,
      details,
      editOrderHandler,
      getBillDetailsHandler,
      getBiddingListHandler,
      getOrderDetailsHandler,
      getOrderListHandler,
      getWaybillDetailsHandler,
      isBiddingLoading,
      isDetailsLoading,
      isLoading,
      isWaybillDetailsLoading,
      lists,
      processOrderActionHandler,
      receiveCashPaymentHandler,
      requestOrderHandler,
      toggleVisibility,
      waybillDetails,
    ]
  );
  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}
