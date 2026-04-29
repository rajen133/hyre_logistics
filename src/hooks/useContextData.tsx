import { useCallback, useMemo, useState } from "react";
import { useAppContext } from "context";
import { Api } from "services";
import { ICallbackFunction, IGetApiQuery } from "interfaces";
import { PAGE_SIZE } from "constant";

function UseContextData() {
  const {
    handler: { setError, withLoading, setSuccess },
  } = useAppContext();
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [lists, setLists] = useState<any>(undefined);
  const [details, setDetails] = useState<any>(undefined);

  const [currentPage, setCurrentPage] = useState(1);

  const { getApi, getPublicApi, putApi, deleteApi, postApi } = useMemo(() => Api(), []);
  const getErrorMessage = useCallback((err?: any): string => {
    let message = err?.message;
    if (err?.data?.length > 0) {
      message = err?.data?.join(", ");
    }
    return message;
  }, []);

  const getListHandler = useCallback(
    async (url: string, query?: IGetApiQuery) => {
      const hideLoading = query?.savePrevState;
      try {
        !hideLoading && setLoading(true);
        const { havePagination, savePrevState, ...restQuery } = query || {};
        const res = await getApi(url, {
          ...restQuery,
          ...(havePagination
            ? {
                pageSize: restQuery?.pageSize || PAGE_SIZE,
                page: restQuery?.page || 1,
              }
            : {}),
        });

        setCurrentPage(havePagination ? Number(restQuery?.page || 1) : 1);
        setLists((prev) => {
          if (!prev || !savePrevState) {
            return res?.data;
          }

          const prevDocs = Array.isArray(prev?.docs) ? prev.docs : [];
          const nextDocs = Array.isArray(res?.data?.docs) ? res.data.docs : [];

          return {
            ...prev,
            ...res?.data,
            docs: [...prevDocs, ...nextDocs],
          };
        });
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    },
    [getApi, getErrorMessage, setError]
  );

  const getDetailsHandler = useCallback(
    async (
      url: string,
      query?: any,
      cb?: ICallbackFunction,
      config?: { hideErrorStatusCodes?: number[] }
    ) => {
      try {
        setDetailsLoading(true);
        setDetails(undefined);
        const res = await getApi(url, query);
        setDetails(res?.data);
        if (typeof cb?.onSuccess === "function") {
          await cb.onSuccess(res?.data);
        }
      } catch (err) {
        const shouldHideError = config?.hideErrorStatusCodes?.includes(err?.status);
        if (!shouldHideError) {
          setError(getErrorMessage(err));
        }
        if (typeof cb?.onError === "function") {
          await cb.onError(err);
        }
      } finally {
        setDetailsLoading(false);
      }
    },
    [getApi, getErrorMessage, setError]
  );

  const getPublicDetailsHandler = useCallback(
    async (url: string, query?: any, cb?: ICallbackFunction, config?: { hideError?: boolean }) => {
      try {
        setDetailsLoading(true);
        setDetails(undefined);
        const res = await getPublicApi(url, query);
        setDetails(res?.data);
        if (typeof cb?.onSuccess === "function") {
          await cb.onSuccess(res?.data);
        }
      } catch (err) {
        if (!config?.hideError) {
          setError(getErrorMessage(err));
        }
        if (typeof cb?.onError === "function") {
          await cb.onError(err);
        }
      } finally {
        setDetailsLoading(false);
      }
    },
    [getPublicApi, getErrorMessage, setError]
  );

  const toggleVisibilityHandler = useCallback(
    async (url: string, cb?: ICallbackFunction) => {
      try {
        await withLoading(async () => {
          const res = await putApi(url);
          if (typeof cb?.onSuccess === "function") {
            await cb.onSuccess(res?.data);
          }
        });
      } catch (err) {
        setError(getErrorMessage(err));

        if (typeof cb?.onError === "function") {
          await cb.onError(err);
        }
      }
    },
    [getErrorMessage, putApi, setError, withLoading]
  );

  const deleteHandler = useCallback(
    async (url: string, cb?: ICallbackFunction) => {
      try {
        await withLoading(async () => {
          const res = await deleteApi(url);
          setSuccess("Deleted successfully");
          if (typeof cb?.onSuccess === "function") {
            await cb.onSuccess(res?.data);
          }
        });
      } catch (err) {
        setError(getErrorMessage(err));

        if (typeof cb?.onError === "function") {
          await cb.onError(err);
        }
      }
    },
    [deleteApi, getErrorMessage, setError, setSuccess, withLoading]
  );

  const editHandler = useCallback(
    async (url: string, payload: any, cb?: ICallbackFunction) => {
      try {
        await withLoading(async () => {
          const res = await putApi(url, payload);
          setSuccess("Update successfully");

          if (typeof cb?.onSuccess === "function") {
            await cb?.onSuccess(res?.data);
          }
        });
      } catch (err) {
        setError(getErrorMessage(err));

        if (typeof cb?.onError === "function") {
          await cb.onError(err);
        }
      }
    },
    [getErrorMessage, putApi, setError, setSuccess, withLoading]
  );

  const saveHandler = useCallback(
    async (
      url: string,
      payload: any,
      cb?: ICallbackFunction,
      config?: {
        hideMessage?: boolean;
        hideLoading?: boolean;
      }
    ) => {
      try {
        const saveTask = async () => {
          const res = await postApi(url, payload);
          !config?.hideMessage && setSuccess("Created successfully");
          if (typeof cb?.onSuccess === "function") {
            await cb.onSuccess(res?.data);
          }
        };
        if (config?.hideLoading) {
          await saveTask();
        } else {
          await withLoading(saveTask);
        }
      } catch (err) {
        !config?.hideMessage && setError(getErrorMessage(err));
        if (typeof cb?.onError === "function") {
          await cb.onError(err);
        }
      }
    },
    [getErrorMessage, postApi, setError, setSuccess, withLoading]
  );

  const value = useMemo(
    () => ({
      isLoading,
      isDetailsLoading,
      lists,
      details,
      setDetails,
      setLists,
      currentPage,
      getListHandler,
      getDetailsHandler,
      getPublicDetailsHandler,
      toggleVisibilityHandler,
      deleteHandler,
      editHandler,
      saveHandler,
    }),
    [
      currentPage,
      deleteHandler,
      details,
      editHandler,
      getDetailsHandler,
      getPublicDetailsHandler,
      getListHandler,
      isDetailsLoading,
      isLoading,
      lists,
      saveHandler,
      toggleVisibilityHandler,
    ]
  );

  return value;
}

export default UseContextData;
