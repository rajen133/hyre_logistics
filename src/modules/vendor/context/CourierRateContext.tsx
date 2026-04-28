import { createContext, useCallback, useMemo, useRef } from "react";
import { ICallbackFunction, IContext, ICourierRate, IPaginateData } from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";

interface ICourierRateContext extends IContext<IPaginateData<ICourierRate>, ICourierRate> {
  cloneRateSlapHandler(payload: any, cb: ICallbackFunction): Promise<void>;
}
export const CourierRateContext = createContext<ICourierRateContext>({
  isLoading: false,
  lists: undefined,
  details: undefined,
  isDetailsLoading: false,

  async editHandler(payload, cb) {},
  async getDetailsHandler(id) {},
  async getListHandler(query) {},
  async cloneRateSlapHandler(payload, cb) {},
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
  const lastListRequestRef = useRef<string>("");
  const getCourierRateListHandler = useCallback(
    async (query: any) => {
      const { vendor, forceRefresh, ...restQuery } = query || {};
      const requestKey = JSON.stringify({
        vendor,
        ...restQuery,
      });
      if (
        !forceRefresh &&
        lastListRequestRef.current === requestKey &&
        (isLoading || lists !== undefined)
      ) {
        return;
      }
      lastListRequestRef.current = requestKey;
      return getListHandler(ApiUrl.courierRate.get_lists(vendor), restQuery);
    },
    [getListHandler, isLoading, lists]
  );

  const getCourierRateDetailsHandler = useCallback(
    async (id: string) => {
      return getDetailsHandler(ApiUrl.courierRate.get_details(id));
    },
    [getDetailsHandler]
  );

  const editCourierRateHandler = useCallback(
    async (payload: any, cb: ICallbackFunction) => {
      if (payload?._id) {
        return editHandler(ApiUrl.courierRate.put_update, payload, {
          onSuccess: async (res: any) => {
            await cb?.onSuccess?.({ data: res, mode: "update" });
          },
          onError: async (error: any) => {
            await cb?.onError?.(error);
          },
        });
      } else {
        return saveHandler(ApiUrl.courierRate.post_save, payload, {
          onSuccess: async (res: any) => {
            await cb?.onSuccess?.({ data: res, mode: "create" });
          },
          onError: async (error: any) => {
            await cb?.onError?.(error);
          },
        });
      }
    },
    [editHandler, saveHandler]
  );

  const cloneRateSlapHandler = useCallback(
    async (payload: any, cb: ICallbackFunction) => {
      return saveHandler(ApiUrl.courierRate.post_clone, payload, cb, {
        hideMessage: true,
      });
    },
    [saveHandler]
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

  const deleteCourierRateHandler = useCallback(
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
      getListHandler: getCourierRateListHandler,
      getDetailsHandler: getCourierRateDetailsHandler,
      editHandler: editCourierRateHandler,
      cloneRateSlapHandler,
      toggleVisibility,
      deleteHandler: deleteCourierRateHandler,
    }),
    [
      cloneRateSlapHandler,
      deleteCourierRateHandler,
      details,
      editCourierRateHandler,
      getCourierRateDetailsHandler,
      getCourierRateListHandler,
      isDetailsLoading,
      isLoading,
      lists,
      toggleVisibility,
    ]
  );
  return <CourierRateContext.Provider value={value}>{children}</CourierRateContext.Provider>;
}
