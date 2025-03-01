import React, { createContext } from "react";
import { Outlet } from "react-router-dom";
import { ICallbackFunction } from "interfaces";
import { Api } from "services";
import { useAppContext } from "context";
import { ApiUrl } from "constant";
import { setAccessToken, setRefreshToken } from "utils";

interface AuthContext {
  loginHandler(payload: any, cb: ICallbackFunction): Promise<void>;
  validateOTPHandler(payload: any, cb: ICallbackFunction): Promise<void>;
}

export const AuthContext = createContext<AuthContext>({
  async loginHandler(payload, cb) {},
  async validateOTPHandler(payload, cb) {},
});
function AuthContextProvider() {
  const {
    handler: { setLoading, setError, getCurrentHandler },
  } = useAppContext();
  const { putApi } = Api();
  const Handlers = {
    async loginHandler(payload: any, cb: ICallbackFunction) {
      try {
        setLoading(true);
        const res = await putApi(ApiUrl.auth.put_requestOTP, payload);
        console.log(res);
        if (typeof cb.onSuccess === "function") {
          await cb.onSuccess(res?.data);
        }
      } catch (err) {
        setError(err?.message);

        if (typeof cb.onError === "function") {
          await cb.onError(err);
        }
      } finally {
        setLoading(false);
      }
    },
    async validateOTPHandler(payload: any, cb: ICallbackFunction) {
      try {
        setLoading(true);
        const res = await putApi(ApiUrl.auth.put_validateOTP, payload);
        setAccessToken(res?.data?.accessToken);
        setRefreshToken(res?.data?.refreshToken);
        await getCurrentHandler();
        if (typeof cb.onSuccess === "function") {
          await cb.onSuccess(res?.data);
        }
      } catch (err) {
        setError(err?.message);

        if (typeof cb.onError === "function") {
          await cb.onError(err);
        }
      } finally {
        setLoading(false);
      }
    },
  };
  return (
    <AuthContext.Provider value={Handlers}>
      <Outlet />
    </AuthContext.Provider>
  );
}

export default AuthContextProvider;
