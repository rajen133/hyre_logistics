import React, { createContext, useMemo } from "react";
import { Outlet } from "react-router-dom";
import { ICallbackFunction } from "interfaces";
import { Api } from "services";
import { useAppContext } from "context";
import { ApiUrl } from "constant";
import { setAccessToken, setRefreshToken } from "utils";
import {
  clearVendorDomainSession,
  getDomainUserTypeValidationError,
  getWorkspaceIdFromValidateOtp,
  getVendorDomainSession,
  isWorkspaceAllowedForVendor,
  resolveAuthMode,
} from "utils";

interface AuthContext {
  loginHandler(payload: any, cb: ICallbackFunction): Promise<void>;
  googleSignInHandler(payload: any, cb: ICallbackFunction): Promise<void>;
  validateOTPHandler(payload: any, cb: ICallbackFunction): Promise<void>;
}

interface ValidateOtpResponseData {
  userType?: string;
  workspace?: string | { _id?: string };
  workspaceID?: string;
  workspaceId?: string;
  accessToken?: string;
  refreshToken?: string;
}

interface ValidateOtpResponse {
  data?: ValidateOtpResponseData;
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
  const authMode = useMemo(() => resolveAuthMode(), []);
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
        const res = (await putApi(ApiUrl.auth.put_validateOTP, payload)) as ValidateOtpResponse;
        const userTypeError = getDomainUserTypeValidationError(authMode.mode, res?.data?.userType);
        if (userTypeError) {
          throw new Error(userTypeError);
        }
        if (authMode.isVendorMode) {
          const session = getVendorDomainSession();
          const expectedWorkspaceId = payload?.workspaceID || session?.workspaceID;
          const actualWorkspaceId = getWorkspaceIdFromValidateOtp(res?.data);
          if (!isWorkspaceAllowedForVendor(expectedWorkspaceId, actualWorkspaceId)) {
            throw new Error("This account is not allowed on this vendor domain.");
          }
        }
        setAccessToken(res?.data?.accessToken);
        setRefreshToken(res?.data?.refreshToken);
        await getCurrentHandler();
        if (typeof cb.onSuccess === "function") {
          await cb.onSuccess(res?.data);
        }
      } catch (err) {
        if (!authMode.isVendorMode) {
          clearVendorDomainSession();
        }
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
        window.location.replace(res?.data);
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
