import React, { createContext, useContext, useState } from "react";
import { HandlerCallbackInterface, HouseInterface } from "interfaces";
import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";
import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  houses: HouseInterface[];
  houseDetails: HouseInterface;
  handlers: {
    getHousesHandler();
    getHouseDetailsHandler(itemId: string);
    editHouseHandler(
      values,
      actions?: FormikHelpers<HouseInterface>,
      callback?: HandlerCallbackInterface
    );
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
    editHouseHandler(values, actions, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi, putApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState },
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
