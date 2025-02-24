import React, { createContext, useContext, useState } from "react";

import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext, OptionContext } from "context";
import { useAuthorizationHook, useConfirmHook } from "hooks";
import {
  BusinessPermissionEnum,
  HandlerCallbackInterface,
  ModuleDataContextInterface,
  ProductRequestInterface,
  PurchaseOrderStatusEnum,
  RoleTypeEnum,
} from "interfaces";
import { FormikHelpers } from "formik";
import { AxiosResponse } from "axios";

interface ProductContextInterface
  extends ModuleDataContextInterface<ProductRequestInterface> {
  changeStatusHandler(
    productId: string,
    payload: any,
    status: PurchaseOrderStatusEnum,
    callback?: HandlerCallbackInterface,
  ): any;
}

export const ProductRequestContext = createContext<ProductContextInterface>({
  isDetailsLoading: false,
  isLoading: false,
  lists: [],
  details: undefined,
  handlers: {
    getListsHandler(query) {},
    getDetailsHandler(itemId) {},
    editDetailsHandler(values, actions, callback) {},
    deleteHandler(itemID, callback) {},
  },
  changeStatusHandler(productId, payload, status, callback) {},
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
  const { checkRoleType, checkHaveAccess } = useAuthorizationHook();
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const isStaff = checkRoleType(RoleTypeEnum.STAFF);
  const haveProductRequestAccess = checkHaveAccess([
    BusinessPermissionEnum.PRODUCT_REQUEST_VIEW,
  ]);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [lists, setLists] = useState([]);
  const [details, setDetails] = useState(null);

  const dataHandlers = {
    getListsHandler: async (query?: any) => {
      try {
        setLoading(true);
        let res = await getApi(
          isStudent || (isStaff && !haveProductRequestAccess)
            ? apiUrl.inventoryRequest.get_myLists
            : apiUrl.inventoryRequest.get_lists,
          {
            ...query,
          },
        );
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
        let res = await getApi(apiUrl.inventoryRequest.get_details(itemId));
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
      actions: FormikHelpers<ProductRequestInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res: AxiosResponse<any, any>, message: string;
        if (isEdit) {
          res = await putApi(apiUrl.inventoryRequest.put_edit(isEdit), values);
          message = "Updated successfully";
        } else {
          res = await postApi(apiUrl.inventoryRequest.post_add, values);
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
        let res = await deleteApi(apiUrl.inventoryRequest.delete(itemsID));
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
    changeStatusHandler: async (
      productId: string,
      payload: any,
      status: PurchaseOrderStatusEnum,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        let url;
        switch (status) {
          case PurchaseOrderStatusEnum.APPROVED:
            url = apiUrl.inventoryRequest.put_approve(productId);
            break;
          case PurchaseOrderStatusEnum.DECLINED:
            url = apiUrl.inventoryRequest.put_decline(productId);
            break;
        }
        const res = await putApi(url, payload);
        getInventoryProductOptionHandler();
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
      } catch (err) {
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
    <ProductRequestContext.Provider value={contextValues}>
      {children}
    </ProductRequestContext.Provider>
  );
};

export default DataContextProvider;
