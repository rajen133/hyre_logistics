import React, { createContext, useMemo } from "react";
import { Outlet } from "react-router-dom";
import { ICallbackFunction } from "interfaces";
import { Api } from "services";
import { useAppContext } from "context";
import { ApiUrl } from "constant";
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
    handler: { withLoading, setError, getCurrentHandler },
  } = useAppContext();
  const { putApi, putPublicApi, getPublicApi } = Api();
  const authMode = useMemo(() => resolveAuthMode(), []);
  const Handlers = {
    async loginHandler(payload: any, cb: ICallbackFunction) {
      try {
        await withLoading(async () => {
          const res = await putPublicApi(ApiUrl.auth.put_requestOTP, payload);
          if (typeof cb.onSuccess === "function") {
            await cb.onSuccess(res?.data);
          }
        });
      } catch (err) {
        let message = err?.message;
        if (err?.data?.length > 0) {
          message = err?.data?.join(", ");
        }
        setError(message);

        if (typeof cb.onError === "function") {
          await cb.onError(err);
        }
      }
    },
    async validateOTPHandler(payload: any, cb: ICallbackFunction) {
      try {
        await withLoading(async () => {
          const res = (await putApi(ApiUrl.auth.put_validateOTP, payload)) as ValidateOtpResponse;
          const userTypeError = getDomainUserTypeValidationError(
            authMode.mode,
            res?.data?.userType
          );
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
          await getCurrentHandler();
          if (typeof cb.onSuccess === "function") {
            await cb.onSuccess(res?.data);
          }
        });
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
      }
    },
    async googleSignInHandler(payload: any, cb: ICallbackFunction) {
      try {
        await withLoading(async () => {
          const res = await getPublicApi(ApiUrl.auth.get_googleLogin(payload?.userType), payload);
          const authUrl = payload?.forceAccountSelection
            ? `${res?.data}&prompt=select_account`
            : res?.data;
          window.location.replace(authUrl);
        });
      } catch (err) {
        let message = err?.message;
        if (err?.data?.length > 0) {
          message = err?.data?.join(", ");
        }
        setError(message);

        if (typeof cb.onError === "function") {
          await cb.onError(err);
        }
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
