import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import {
  HandlerCallbackInterface,
  ModuleDataContextInterface,
  CustomAttributeListInterface,
  StudentAttributeInterface,
} from "interfaces";
import { useConfirmHook } from "hooks";

interface ContextInterface
  extends ModuleDataContextInterface<StudentAttributeInterface> {
  attributes: Partial<CustomAttributeListInterface>;
  getCustomAttributeListHandler(): any;
}

export const AttributeContext = createContext<ContextInterface>({
  isLoading: false,
  details: undefined,
  attributes: {},
  getCustomAttributeListHandler(): any {},
  handlers: {
    getDetailsHandler() {},
    editDetailsHandler(itemID: string, callback) {},
  },
});

const AttributeContextProvider = ({ children }) => {
  const { postApi, getApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [details, setDetails] = useState();
  const [attributes, setAttributes] = useState({});
  const dataHandlers = {
    getDetailsHandler: async () => {
      try {
        setLoading(true);
        let res = await getApi(apiUrl.customAttribute.get_lists, {});
        const data = res?.data;
        setDetails(data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    getCustomAttributeListHandler: async () => {
      try {
        setLoadingState(true);
        let res = await getApi(
          apiUrl.customAttribute.get_customAttributeLists,
          {},
        );
        const data = res?.data;
        setAttributes(data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoadingState(false);
      }
    },
    editDetailsHandler: async (
      values: any,
      actions: FormikHelpers<any>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);

        const res: any = await postApi(apiUrl.customAttribute.post_add, values);

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(
          true,
          res?.message || "Attribute updated successfully.",
        );
      } catch (err) {
        if (typeof err?.message === "object") {
          Object.keys(err?.message).map((e) => {
            actions?.setFieldError(e, err?.message[e]?.join(","));
          });
        }
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Validation error",
        );
      } finally {
        setLoadingState(false);
      }
    },
  };

  const contextValues = {
    isLoading,
    details,
    attributes,
    handlers: dataHandlers,
    getCustomAttributeListHandler: dataHandlers.getCustomAttributeListHandler,
  };

  return (
    <AttributeContext.Provider value={contextValues}>
      {children}
    </AttributeContext.Provider>
  );
};

export default AttributeContextProvider;
