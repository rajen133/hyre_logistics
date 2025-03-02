import React, { useContext, useEffect } from "react";
import { OptionContext, useAppContext } from "context";
import { MyLoader } from "components";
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
    </>
  );
}

export default Init;
