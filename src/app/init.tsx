import React, { useEffect } from "react";
import { useAppContext } from "context";
import { Loader } from "components";
import { getAccessToken, getRefreshToken } from "utils";
function Init({ children }) {
  const {
    isLoading,
    handler: { getCurrentHandler, setAuthenticating },
  } = useAppContext();

  useEffect(() => {
    (async () => {
      if (getAccessToken() && getRefreshToken()) {
        await getCurrentHandler();
      } else {
        setAuthenticating(false);
      }
    })();
  }, []);

  return (
    <>
      {children}
      {isLoading && <Loader />}
    </>
  );
}

export default Init;
