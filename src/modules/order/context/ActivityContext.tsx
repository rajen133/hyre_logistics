import { createContext, useCallback, useMemo } from "react";
import { ICallbackFunction, IContext, IPaginateData, IActivity, IGetApiQuery } from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";

interface IActivityContext extends IContext<IPaginateData<IActivity>, IActivity> {
  applyCouponHandler(activityId: string, couponCode: string, cb: ICallbackFunction): Promise<void>;
  revokeCouponHandler(activityId: string, cb: ICallbackFunction): Promise<void>;
  editTimelineHandler(
    activityId: string,
    timelineId: string,
    payload: any,
    cb: ICallbackFunction
  ): Promise<void>;
  rollbackTimelineHandler(packageID: string, cb: ICallbackFunction): Promise<void>;
}

export const ActivityContext = createContext<IActivityContext>({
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
  async applyCouponHandler(activityId, couponCode, cb) {},
  async revokeCouponHandler(activityId, cb) {},
  async editTimelineHandler(activityId, timelineId, payload, cb) {},
  async rollbackTimelineHandler(packageID, cb) {},
});

export default function ContextProvider({ children }) {
  const {
    isLoading,
    isDetailsLoading,
    getDetailsHandler,
    details,
    getListHandler,
    lists,
    setLists,
    editHandler,
    saveHandler,
    currentPage,
    deleteHandler,
  } = useContextData();

  const getActivityListHandler = useCallback(
    async (query: IGetApiQuery) => {
      return getListHandler(ApiUrl.activity.get_list, {
        ...query,
        havePagination: true,
      });
    },
    [getListHandler]
  );

  const getActivityDetailsHandler = useCallback(
    async (id: string) => {
      return getDetailsHandler(
        ApiUrl.activity.get_details(id),
        undefined,
        {
          onSuccess: async (res) => {
            // update the list status
            const tempData: IActivity[] = [...(lists?.docs || [])];
            const detailsIndex = tempData?.findIndex(
              (e) => e?.courier?.order?._id === res?.courier?.order?._id
            );
            if (detailsIndex === -1) return;
            tempData[detailsIndex].courier.order.status = res?.courier?.order?.status;
            setLists((prev: any) => {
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
    [getDetailsHandler, lists?.docs, setLists]
  );

  const applyCouponHandler = useCallback(
    async (activityId: string, couponCode: string, cb: ICallbackFunction) => {
      return editHandler(ApiUrl.activity.put_applyCoupon(activityId, couponCode), undefined, cb);
    },
    [editHandler]
  );

  const revokeCouponHandler = useCallback(
    async (activityId: string, cb: ICallbackFunction) => {
      return deleteHandler(ApiUrl.activity.delete_revokeCoupon(activityId), cb);
    },
    [deleteHandler]
  );

  const editActivityTimelineHandler = useCallback(
    async (activityId: string, timelineId: string, payload: any, cb: ICallbackFunction) => {
      return editHandler(ApiUrl.activity.put_timeline(activityId, timelineId), payload, cb);
    },
    [editHandler]
  );

  const rollbackTimelineHandler = useCallback(
    async (packageID: string, cb: ICallbackFunction) => {
      return saveHandler(ApiUrl.activity.post_rollback(packageID), undefined, cb);
    },
    [saveHandler]
  );

  const editActivityHandler = useCallback(
    async (payload: any, cb: ICallbackFunction) => {
      if (payload?._id) {
        return editHandler(ApiUrl.courierRate.put_update, payload, cb);
      } else {
        return saveHandler(ApiUrl.courierRate.post_save, payload, cb);
      }
    },
    [editHandler, saveHandler]
  );

  const deleteActivityHandler = useCallback(
    async (id: string, cb: ICallbackFunction) => {
      return deleteHandler(ApiUrl.courierRate.delete_remove(id), cb);
    },
    [deleteHandler]
  );

  const value = useMemo(
    () => ({
      isDetailsLoading,
      isLoading,
      lists,
      details,
      currentPage,
      getListHandler: getActivityListHandler,
      getDetailsHandler: getActivityDetailsHandler,
      applyCouponHandler,
      revokeCouponHandler,
      editTimelineHandler: editActivityTimelineHandler,
      rollbackTimelineHandler,
      editHandler: editActivityHandler,
      deleteHandler: deleteActivityHandler,
    }),
    [
      applyCouponHandler,
      currentPage,
      deleteActivityHandler,
      details,
      editActivityHandler,
      editActivityTimelineHandler,
      getActivityDetailsHandler,
      getActivityListHandler,
      isDetailsLoading,
      isLoading,
      lists,
      revokeCouponHandler,
      rollbackTimelineHandler,
    ]
  );

  return <ActivityContext.Provider value={value}>{children}</ActivityContext.Provider>;
}
