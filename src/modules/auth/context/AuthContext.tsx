import React, { createContext } from "react";
import { Outlet } from "react-router-dom";
import { ICallbackFunction, LocalStorageName } from "interfaces";
import { Api } from "services";
import { useAppContext } from "context";
import { ApiUrl } from "constant";

interface AuthContext {
  loginHandler(payload: any, cb: ICallbackFunction): Promise<void>;
  googleSignInHandler(payload: any, cb: ICallbackFunction): Promise<void>;
  validateOTPHandler(payload: any, cb: ICallbackFunction): Promise<void>;
}

export const AuthContext = createContext<AuthContext>({
  async loginHandler(payload, cb) {},
  async validateOTPHandler(payload, cb) {},
  async googleSignInHandler(payload, cb) {},
});
function AuthContextProvider() {
  const {
    handler: { setLoading, setError, getCurrentHandler },
  } = useAppContext();
  const { putApi, getApi } = Api();
  const Handlers = {
    async loginHandler(payload: any, cb: ICallbackFunction) {
      try {
        setLoading(true);
        const res = await putApi(ApiUrl.auth.put_requestOTP, payload);
        if (typeof cb.onSuccess === "function") {
          await cb.onSuccess(res?.data);
        }
      } catch (err) {
        let message = err?.message;
        if (err?.data?.length > 0) {
          message = err?.data?.join(", ");
        }
        setError(message);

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
        localStorage.removeItem(LocalStorageName.REFRESH_TOKEN);
        await getCurrentHandler();
        if (typeof cb.onSuccess === "function") {
          await cb.onSuccess(res?.data);
        }
      } catch (err) {
        let message = err?.message;
        if (err?.data?.length > 0) {
          message = err?.data?.join(", ");
        }
        setError(message);

        if (typeof cb.onError === "function") {
          await cb.onError(err);
        }
      } finally {
        setLoading(false);
      }
    },
    async googleSignInHandler(payload: any, cb: ICallbackFunction) {
      try {
        setLoading(true);
        const res = await getApi(ApiUrl.auth.get_googleLogin(payload?.userType), payload);
        const authUrl = payload?.forceAccountSelection
          ? `${res?.data}&prompt=select_account`
          : res?.data;
        window.location.replace(authUrl);
      } catch (err) {
        let message = err?.message;
        if (err?.data?.length > 0) {
          message = err?.data?.join(", ");
        }
        setError(message);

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
