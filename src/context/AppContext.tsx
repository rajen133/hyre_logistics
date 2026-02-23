import React, { createContext, useContext, useReducer } from "react";
import { AppReducerActionEnum, IAppContext, IAppState } from "./context.interface";
import { Api } from "services";
import { ApiUrl, PageLinks } from "constant";
import {
  clearVendorDomainSession,
  getDomainHostContext,
  getVendorDomainSession,
  setAccessToken,
  setRefreshToken,
} from "utils";
import { useNavigate } from "react-router-dom";
import { UserType } from "interfaces";

const toIdString = (value: unknown): string | undefined => {
  if (!value) return undefined;
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  if (typeof value === "object") {
    const record = value as Record<string, unknown>;
    const nested = record._id ?? record.id;
    if (typeof nested === "string" || typeof nested === "number") return String(nested);
  }
  return undefined;
};

const isVendorUserType = (value: unknown): boolean => {
  if (typeof value !== "string") return false;
  return (
    value.startsWith("vendor:") ||
    value === "international_cargo_vendor" ||
    value === "domestic_logistic_vendor"
  );
};

const InitialState: IAppState = {
  isLoading: false,
  isAuthenticating: true,
  isAuthenticated: false,
  showWalletBalance: true,
  isError: false,
  error: null,
  isSuccess: false,
  successMessage: "",
  userDetails: null,
  setting: null,
  count: {
    notificationCount: 0,
    threadCount: 0,
  },
};
const AppStateContext = createContext<IAppContext>({
  ...InitialState,
  handler: {
    setShowWalletBalance(state) {},
    setAuthenticated(state) {},
    setAuthenticating(state) {},
    setLoading(state) {},
    setError(message) {},
    setSuccess(message) {},
    async getCurrentHandler() {},
    async getSettingsHandler() {},
    async getCountHandler() {},
    logoutHandler: async (userRole) => {},
    clearError(): any {},
    clearSuccess(): any {},
  },
});

function AppContextProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, InitialState);
  const { getApi, deleteApi } = Api();
  const navigate = useNavigate();
  // Handlers
  const Handlers = {
    setLoading: (isLoading: boolean) => {
      dispatch({ type: AppReducerActionEnum.SET_LOADING, payload: isLoading });
    },
    setShowWalletBalance: (status: boolean) => {
      dispatch({
        type: AppReducerActionEnum.SET_SHOW_WALLET_BALANCE,
        payload: status,
      });
    },

    setAuthenticating: (isAuthenticating: boolean) => {
      dispatch({
        type: AppReducerActionEnum.SET_AUTHENTICATING,
        payload: isAuthenticating,
      });
    },

    setAuthenticated: (isAuthenticated: boolean) => {
      dispatch({
        type: AppReducerActionEnum.SET_AUTHENTICATED,
        payload: isAuthenticated,
      });
    },

    setError: (error: string) => {
      dispatch({ type: AppReducerActionEnum.SET_ERROR, payload: error });
    },

    clearError: () => {
      dispatch({ type: AppReducerActionEnum.CLEAR_ERROR });
    },

    setSuccess: (message: string) => {
      dispatch({ type: AppReducerActionEnum.SET_SUCCESS, payload: message });
    },

    clearSuccess: () => {
      dispatch({ type: AppReducerActionEnum.CLEAR_SUCCESS });
    },

    setUserDetails: (userDetails: any) => {
      dispatch({
        type: AppReducerActionEnum.SET_USER_DETAILS,
        payload: userDetails,
      });
    },

    logout: () => {
      dispatch({ type: AppReducerActionEnum.LOGOUT });
    },
    getCountHandler: async () => {
      try {
        const res = await getApi(ApiUrl.auth.get_unReadCount);
        dispatch({ type: AppReducerActionEnum.SET_COUNT, payload: res?.data });
      } catch (err) {
      } finally {
      }
    },
    getSettingsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.auth.get_setting);
        dispatch({
          type: AppReducerActionEnum.SET_SETTING,
          payload: res?.data,
        });
      } catch (err) {
      } finally {
      }
    },
    getCurrentHandler: async () => {
      try {
        Handlers?.setAuthenticating(true);
        const res = await getApi(ApiUrl.auth.get_currentProfile);
        const hostContext = getDomainHostContext();
        const currentUserType = res?.data?.userType;
        if (hostContext.mode === "admin" && currentUserType !== UserType.HYRE) {
          throw new Error("Admin login is only allowed on admin domain.");
        }
        if (hostContext.mode === "app" && currentUserType !== UserType.USER) {
          throw new Error("User login is only allowed on app domain.");
        }
        if (hostContext.mode === "vendor") {
          const vendorSession = getVendorDomainSession();
          const expectedWorkspaceId = toIdString(vendorSession?.workspaceID);
          const workspace = res?.data?.workspace;
          const workspaceCandidates = [
            toIdString(workspace),
            toIdString((workspace as Record<string, unknown> | undefined)?._id),
            toIdString((workspace as Record<string, unknown> | undefined)?.id),
            toIdString((workspace as Record<string, unknown> | undefined)?.vendor),
            toIdString(res?.data?.workspaceID),
            toIdString(res?.data?.workspaceId),
          ].filter(Boolean) as string[];

          if (
            expectedWorkspaceId &&
            workspaceCandidates.length &&
            !workspaceCandidates.includes(expectedWorkspaceId)
          ) {
            throw new Error("Session does not belong to this vendor domain.");
          }
          if (!isVendorUserType(currentUserType)) {
            throw new Error("Only vendor login is allowed on vendor domains.");
          }
        } else {
          clearVendorDomainSession();
        }
        Handlers.setUserDetails(res?.data);
        Handlers.setAuthenticated(true);
      } catch (err) {
        // Handlers?.setError(err?.message);
        Handlers.setAuthenticated(false);
        setAccessToken();
        setRefreshToken();
      } finally {
        Handlers.setAuthenticating(false);
      }
    },
    logoutHandler: async (userRole?: UserType) => {
      try {
        Handlers?.setLoading(true);
        await deleteApi(ApiUrl.auth.delete_logout, undefined, {
          tokenType: "refresh",
        });
        Handlers?.logout();
        navigate(PageLinks.auth.logout(userRole));
      } catch (err) {
        Handlers?.setError(err?.message);
      } finally {
        setAccessToken();
        setRefreshToken();
        clearVendorDomainSession();
        Handlers?.setLoading(false);
        Handlers?.setAuthenticated(false);
      }
    },
  };

  return (
    <AppStateContext.Provider
      value={{
        ...state,
        handler: Handlers,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

const reducer = (state: IAppState, action: { payload?: any; type: AppReducerActionEnum }) => {
  switch (action.type) {
    case AppReducerActionEnum.SET_LOADING:
      return { ...state, isLoading: action.payload };
    case AppReducerActionEnum.SET_AUTHENTICATING:
      return { ...state, isAuthenticating: action.payload };
    case AppReducerActionEnum.SET_SETTING:
      return { ...state, setting: action.payload };
    case AppReducerActionEnum.SET_SHOW_WALLET_BALANCE:
      return { ...state, showWalletBalance: action.payload };
    case AppReducerActionEnum.SET_AUTHENTICATED:
      return { ...state, isAuthenticated: action.payload };
    case AppReducerActionEnum.SET_ERROR:
      return { ...state, isError: true, error: action.payload };
    case AppReducerActionEnum.CLEAR_ERROR:
      return { ...state, isError: false, error: null };
    case AppReducerActionEnum.SET_SUCCESS:
      return { ...state, isSuccess: true, successMessage: action.payload };
    case AppReducerActionEnum.CLEAR_SUCCESS:
      return { ...state, isSuccess: false, successMessage: "" };
    case AppReducerActionEnum.SET_USER_DETAILS:
      return { ...state, userDetails: action.payload };
    case AppReducerActionEnum.SET_COUNT:
      return { ...state, count: action.payload };
    case AppReducerActionEnum.LOGOUT:
      return {
        ...InitialState,
        isAuthenticating: false,
      };
    default:
      return state;
  }
};

export const useAppContext = () => useContext(AppStateContext);
export default AppContextProvider;
