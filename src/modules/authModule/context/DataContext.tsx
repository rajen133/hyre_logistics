import React, { useContext, createContext } from "react";
import { Outlet } from "react-router-dom";
import { apiUrl } from "utils";
import { Api } from "services";
import { AppContext } from "context";
import { HandlerCallbackInterface } from "interfaces";

export const DataContext = createContext({
  loginHandler: (values, actions) => {},
  searchUserHandler: (values, handlers: HandlerCallbackInterface) => {},
  validateAndSendOTPHandler: (values, handlers: HandlerCallbackInterface) => {},
  resetPasswordHandler: (values, handlers: HandlerCallbackInterface) => {},
  validateOTPHandler: (values, handlers: HandlerCallbackInterface) => {},
});

export default function DataContextProvider() {
  const { postApi } = Api();
  const { handlers } = useContext(AppContext);

  const loginHandler = async (values, { setFieldError, setSubmitting }) => {
    try {
      setSubmitting(true);
      const res = await postApi(apiUrl.auth.post_login, values);
      handlers?.loginHandler(res?.data?.token);
    } catch (error) {
      setFieldError("error", error?.message);
    } finally {
      setSubmitting(false);
    }
  };
  const searchUserHandler = async (
    values,
    handlers: HandlerCallbackInterface
  ) => {
    try {
      const res = await postApi(apiUrl.forgotPassword.post_search, values);
      if (typeof handlers?.onSuccess === "function") {
        handlers?.onSuccess(res);
      }
    } catch (error) {
      if (typeof handlers?.onError === "function") {
        handlers?.onError(error);
      }
    }
  };
  const validateAndSendOTPHandler = async (
    values,
    handlers: HandlerCallbackInterface
  ) => {
    try {
      const res = await postApi(
        apiUrl.forgotPassword.post_validate_send_otp,
        values
      );
      if (typeof handlers?.onSuccess === "function") {
        handlers?.onSuccess(res);
      }
    } catch (error) {
      if (typeof handlers?.onError === "function") {
        handlers?.onError(error);
      }
    }
  };
  const validateOTPHandler = async (
    values,
    handlers: HandlerCallbackInterface
  ) => {
    try {
      const res = await postApi(
        apiUrl.forgotPassword.post_validate_otp,
        values
      );
      if (typeof handlers?.onSuccess === "function") {
        handlers?.onSuccess(res);
      }
    } catch (error) {
      if (typeof handlers?.onError === "function") {
        handlers?.onError(error);
      }
    }
  };
  const resetPasswordHandler = async (
    values,
    handlers: HandlerCallbackInterface
  ) => {
    try {
      const res = await postApi(
        apiUrl.forgotPassword.post_reset_password,
        values
      );
      if (typeof handlers?.onSuccess === "function") {
        handlers?.onSuccess(res);
      }
    } catch (error) {
      if (typeof handlers?.onError === "function") {
        handlers?.onError(error);
      }
    }
  };

  let contextValue = {
    loginHandler,
    searchUserHandler,
    resetPasswordHandler,
    validateAndSendOTPHandler,
    validateOTPHandler,
  };
  return (
    <DataContext.Provider value={contextValue}>
      <Outlet />
    </DataContext.Provider>
  );
}
