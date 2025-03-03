import React, { useContext, useEffect } from "react";
import { OptionContext, useAppContext } from "context";
import { MyLoader } from "components";
import { message } from "antd";
import { getAccessToken, getRefreshToken } from "utils";
function Init({ children }) {
  const {
    isLoading,
    isAuthenticated,
    handler: { getCurrentHandler, setAuthenticating },
  } = useAppContext();
  const {
    handlers: { getDeliveryTypeOptions, getBadgeOptions, getVendorOptions },
  } = useContext(OptionContext);
  useEffect(() => {
    (async () => {
      if (getAccessToken() && getRefreshToken()) {
        await getCurrentHandler();
      } else {
        setAuthenticating(false);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      if (!isAuthenticated) return;
      await Promise.all([
        getBadgeOptions(),
        getVendorOptions(),
        getDeliveryTypeOptions(),
      ]);
    })();
  }, [isAuthenticated]);

  return (
    <>
      {children}
      {isLoading && <MyLoader />}
      <MessagePopUp />
    </>
  );
}
const MessagePopUp = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const {
    isError,
    isSuccess,
    error: errorMessage,
    successMessage,
    handler,
  } = useAppContext();

  useEffect(() => {
    if (isSuccess && successMessage) {
      success();
    }
    if (isError && errorMessage) {
      error();
    }
  }, [isSuccess, isError, successMessage, errorMessage]);

  const success = () => {
    messageApi.open({
      type: "success",
      content: successMessage,
      onClose: handler.clearSuccess,
    });
  };

  const error = () => {
    messageApi.open({
      type: "error",
      content: errorMessage,
      onClose: handler.clearError,
    });
  };

  return <>{contextHolder}</>;
};

export default Init;
