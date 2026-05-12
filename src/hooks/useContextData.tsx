import { useCallback, useMemo, useRef, useState } from "react";
import { useAppContext } from "context";
import { Api } from "services";
import { ICallbackFunction, IGetApiQuery } from "interfaces";
import { PAGE_SIZE } from "constant";

const getPaginatedQuery = (query?: IGetApiQuery) => {
  const { havePagination, pageSize, page, ...restQuery } = query || {};

  return {
    havePagination,
    requestQuery: {
      ...restQuery,
      ...(havePagination
        ? {
            pageSize: pageSize || PAGE_SIZE,
            page: page || 1,
          }
        : {}),
    },
    resolvedPage: havePagination ? Number(page || 1) : 1,
  };
};

const mergePaginatedDocs = (prev: any, next: any) => {
  const prevDocs = Array.isArray(prev?.docs) ? prev.docs : [];
  const nextDocs = Array.isArray(next?.docs) ? next.docs : [];

  return {
    ...prev,
    ...next,
    docs: [...prevDocs, ...nextDocs],
  };
};

function UseContextData() {
  const {
    handler: { setError, withLoading, setSuccess },
  } = useAppContext();
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [lists, setLists] = useState<any>(undefined);
  const [details, setDetails] = useState<any>(undefined);

  const [currentPage, setCurrentPage] = useState(1);
  const latestListRequestIdRef = useRef(0);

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
      const shouldPreservePreviousState = !!query?.savePrevState;
      const shouldResetOnLoad = !shouldPreservePreviousState && !!query?.resetOnLoad;
      const requestId = latestListRequestIdRef.current + 1;
      latestListRequestIdRef.current = requestId;

      const isLatestRequest = () => requestId === latestListRequestIdRef.current;
      try {
        !hideLoading && setLoading(true);
        const { requestQuery, resolvedPage } = getPaginatedQuery(query);

        if (shouldResetOnLoad) {
          setLists(undefined);
          setCurrentPage(1);
        }

        const res = await getApi(url, requestQuery);

        if (!isLatestRequest()) return;

        setCurrentPage(resolvedPage);
        setLists((prev) => {
          if (!prev || !shouldPreservePreviousState) {
            return res?.data;
          }

          return mergePaginatedDocs(prev, res?.data);
        });
      } catch (err) {
        if (isLatestRequest()) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (!hideLoading && isLatestRequest()) {
          setLoading(false);
        }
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
