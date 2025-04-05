import { useState } from "react";
import { useAppContext } from "context";
import { Api } from "services";
import { ICallbackFunction } from "interfaces";

function UseContextData() {
  const {
    handler: { setError, setLoading: setAppLoading, setSuccess },
  } = useAppContext();
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [lists, setLists] = useState<any>(undefined);
  const [details, setDetails] = useState<any>(undefined);
  const { getApi, putApi, deleteApi, postApi } = Api();
  const getErroMessage = (err?: any): string => {
    let message = err?.message;
    if (err?.data?.length > 0) {
      message = err?.data?.join(", ");
    }
    return message;
  };
  const Handlers = {
    async getListHandler(url: string, query?: any) {
      try {
        setLoading(true);
        setLists(undefined);
        const res = await getApi(url, query);
        setLists(res?.data);
      } catch (err) {
        setError(getErroMessage(err));
      } finally {
        setLoading(false);
      }
    },
    async getDetailsHandler(url: string, query?: any) {
      try {
        setDetailsLoading(true);
        setDetails(undefined);
        const res = await getApi(url, query);
        setDetails(res?.data);
      } catch (err) {
        setError(getErroMessage(err));
      } finally {
        setDetailsLoading(false);
      }
    },
    async toggleVisibilityHandler(url: string, cb?: ICallbackFunction) {
      try {
        setAppLoading(true);
        const res = await putApi(url);
        if (typeof cb?.onSuccess === "function") {
          await cb.onSuccess(res?.data);
        }
      } catch (err) {
        setError(getErroMessage(err));

        if (typeof cb?.onError === "function") {
          await cb.onError(err);
        }
      } finally {
        setAppLoading(false);
      }
    },
    async deleteHandler(url: string, cb?: ICallbackFunction) {
      try {
        setAppLoading(true);
        const res = await deleteApi(url);
        setSuccess("Deleted successfully");
        if (typeof cb?.onSuccess === "function") {
          await cb.onSuccess(res?.data);
        }
      } catch (err) {
        setError(getErroMessage(err));

        if (typeof cb?.onError === "function") {
          await cb.onError(err);
        }
      } finally {
        setAppLoading(false);
      }
    },
    async editHandler(url: string, payload: any, cb?: ICallbackFunction) {
      try {
        setAppLoading(true);
        const res = await putApi(url, payload);
        setSuccess("Update successfully");

        if (typeof cb?.onSuccess === "function") {
          await cb.onSuccess(res?.data);
        }
      } catch (err) {
        setError(getErroMessage(err));

        if (typeof cb?.onError === "function") {
          await cb.onError(err);
        }
      } finally {
        setAppLoading(false);
      }
    },
    async saveHandler(
      url: string,
      payload: any,
      cb?: ICallbackFunction,
      config?: {
        hideMessage?: boolean;
        hideLoading?: boolean;
      },
    ) {
      try {
        !config?.hideLoading && setAppLoading(true);
        const res = await postApi(url, payload);
        !config?.hideMessage && setSuccess("Created successfully");
        if (typeof cb?.onSuccess === "function") {
          await cb.onSuccess(res?.data);
        }
      } catch (err) {
        !config?.hideMessage && setError(getErroMessage(err));
        if (typeof cb?.onError === "function") {
          await cb.onError(err);
        }
      } finally {
        !config?.hideLoading && setAppLoading(false);
      }
    },
  };

  return {
    isLoading,
    isDetailsLoading,
    lists,
    details,
    setDetails,
    setLists,
    ...Handlers,
  };
}

export default UseContextData;
