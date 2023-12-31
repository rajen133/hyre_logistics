import React, { createContext, useContext, useState } from "react";
import { HandlerCallbackInterface, HouseInterface } from "interfaces";
import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";
import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import useConfirm from "../../../hooks/useConfirmHook";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  houses: HouseInterface[];
  houseDetails: HouseInterface;
  handlers: {
    getHousesHandler();
    getHouseDetailsHandler(itemId: string);
    setHousePriorityHandler(values, callback?: HandlerCallbackInterface);
    editHouseHandler(
      values,
      actions?: FormikHelpers<HouseInterface>,
      callback?: HandlerCallbackInterface
    );
    deleteHouseHandler(itemID: string, callback?: HandlerCallbackInterface);
  };
}

export const HouseContext = createContext<ContextInterface>({
  houseDetails: undefined,
  isDetailsLoading: false,
  isLoading: false,
  houses: [],
  handlers: {
    getHousesHandler() {},
    getHouseDetailsHandler(itemId: string) {},
    setHousePriorityHandler(values, callback) {},
    editHouseHandler(values, actions, callback) {},
    deleteHouseHandler(itemID, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi, putApi, deleteApi } = Api();
  const { confirm } = useConfirm();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);

  const [houses, setHouses] = useState([]);
  const [houseDetails, setHouseDetails] = useState();

  const dataHandlers = {
    async getHousesHandler() {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.house.get_houses);
        setHouses(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    async getHouseDetailsHandler(itemId) {
      try {
        setDetailsLoading(true);
        setHouseDetails(undefined);
        let res = await getApi(ApiUrl.house.get_houseDetails(itemId));
        setHouseDetails(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    setHousePriorityHandler: async (
      values,
      callback: HandlerCallbackInterface
    ) => {
      try {
        let res = await postApi(ApiUrl.house.post_setHousePriority, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
      } catch (err) {
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
      }
    },
    editHouseHandler: async (
      values,
      actions: FormikHelpers<HouseInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(ApiUrl.house.put_editHouseDetails(isEdit), values);
          message = "House updated successfully";
        } else {
          res = await postApi(ApiUrl.house.post_addHouse, values);
          message = "House added successfully";
        }
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, message);
      } catch (err) {
        if (err?.message?.code && err?.message?.code?.length > 0) {
          const message = err?.message?.code[0];
          setErrorState(true, message);
          actions?.setFieldError("code", message);
        } else {
          setErrorState(true, err?.message);
        }
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(false);
      }
    },
    deleteHouseHandler: async (
      itemsID: string,
      callback: HandlerCallbackInterface
    ) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this House?"
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.house.delete_house(itemsID));

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "House deleted successfully");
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

  const contextValues = {
    isLoading,
    isDetailsLoading,
    houseDetails,
    houses,
    handlers: dataHandlers,
  };

  return (
    <HouseContext.Provider value={contextValues}>
      <Outlet />
    </HouseContext.Provider>
  );
};

export default DataContextProvider;
