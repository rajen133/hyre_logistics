import React, { createContext, useContext, useState } from "react";

import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext, OptionContext } from "context";
import { useConfirmHook } from "hooks";
import {
  HandlerCallbackInterface,
  PurchaseOrderInterface,
  ModuleDataContextInterface,
  PurchaseOrderStatusEnum,
} from "interfaces";
import { FormikHelpers } from "formik";
import { AxiosResponse } from "axios";

interface PurchaseOrderContextInterface
  extends ModuleDataContextInterface<PurchaseOrderInterface> {
  changePurchaseOrderStatusHandler(
    id: string,
    type: PurchaseOrderStatusEnum,
    callback?: HandlerCallbackInterface,
  ): any;
}

export const PurchaseOrderContext =
  createContext<PurchaseOrderContextInterface>({
    isDetailsLoading: false,
    isLoading: false,
    lists: [],
    details: undefined,
    handlers: {
      getListsHandler(query) {},
      getDetailsHandler(itemId) {},
      editDetailsHandler(values, actions, callback): any {},
      deleteHandler(itemID: string, callback): any {},
    },
    changePurchaseOrderStatusHandler(id, status, callback) {},
  });

const DataContextProvider = ({ children }) => {
  const { postApi, getApi, putApi, deleteApi } = Api();
  const { confirm } = useConfirmHook();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const {
    handlers: { getInventoryProductOptionHandler },
  } = useContext(OptionContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [lists, setLists] = useState([]);
  const [details, setDetails] = useState(null);

  const dataHandlers = {
    getListsHandler: async (query?: any) => {
      try {
        setLoading(true);
        let res = await getApi(apiUrl.inventoryPurchaseOrder.get_lists, {
          ...query,
        });
        const data = res?.data;
        setLists(data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    getDetailsHandler: async (itemId: string) => {
      try {
        setDetailsLoading(true);
        setDetails(undefined);
        let res = await getApi(
          apiUrl.inventoryPurchaseOrder.get_details(itemId),
        );
        let data = res?.data;

        setDetails(data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    editDetailsHandler: async (
      values: any,
      actions: FormikHelpers<PurchaseOrderInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res: AxiosResponse<any, any>, message: string;
        if (isEdit) {
          res = await putApi(
            apiUrl.inventoryPurchaseOrder.put_edit(isEdit),
            values,
          );
          message = "Updated successfully";
        } else {
          res = await postApi(apiUrl.inventoryPurchaseOrder.post_add, values);
          message = "Added successfully";
        }
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, message);
      } catch (err) {
        if (typeof err?.message === "object") {
          Object.keys(err?.message).map((e) => {
            actions?.setFieldError(e, err?.message[e]?.join(","));
          });
        }
        setErrorState(
          true,
          typeof err?.message === "string"
            ? err?.message
            : "Something went wrong",
        );
      } finally {
        setLoadingState(false);
      }
    },
    deleteHandler: async (
      itemsID: string,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this?",
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(
          apiUrl.inventoryPurchaseOrder.delete(itemsID),
        );
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Deleted successfully");
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
  };

  const extraHandlers = {
    changePurchaseOrderStatusHandler: async (
      id: string,
      status: PurchaseOrderStatusEnum,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        let url: string;
        switch (status) {
          case PurchaseOrderStatusEnum.APPROVED:
            url = apiUrl.inventoryPurchaseOrder.put_approve(id);
            break;
          case PurchaseOrderStatusEnum.DECLINED:
            url = apiUrl.inventoryPurchaseOrder.put_decline(id);
            break;
          case PurchaseOrderStatusEnum.RECEIVED:
            url = apiUrl.inventoryPurchaseOrder.put_receive(id);
            break;
          default:
            url = apiUrl.inventoryPurchaseOrder.put_decline(id);
            break;
        }
        const res = await putApi(url);
        getInventoryProductOptionHandler();

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string"
            ? err?.message
            : "Something went error",
        );
      } finally {
        setLoadingState(false);
      }
    },
  };
  const contextValues = {
    isLoading,
    isDetailsLoading,
    details,
    lists,
    handlers: dataHandlers,
    ...extraHandlers,
  };

  return (
    <PurchaseOrderContext.Provider value={contextValues}>
      {children}
    </PurchaseOrderContext.Provider>
  );
};

export default DataContextProvider;
