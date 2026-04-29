import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
} from "react";
import { AppReducerActionEnum, IAppContext, IAppState } from "./context.interface";
import { Api } from "services";
import { ApiUrl, PageLinks } from "constant";
import {
  addSessionExpiredListener,
  clearVendorDomainSession,
  getDomainUserTypeValidationError,
  getVendorIdFromCurrentProfile,
  getSanitizedReturnUrl,
  getVendorDomainSession,
  isVendorAllowedForDomain,
  resolveAuthMode,
  resolveVendorDomainSession,
} from "utils";
import { useLocation, useNavigate } from "react-router-dom";
import { QueryNames, UserType } from "interfaces";
import MyConfirm from "components/ui/MyConfirm";
import {
  resolveAnalyticsEnvironment,
  trackHyreAnalyticsEvent,
} from "../services/analytics/tracker";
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
    async withLoading(task) {
      return await task();
    },
    setError(message) {},
    setSuccess(message) {},
    async getCurrentHandler() {},
    async getSettingsHandler() {},
    async getCountHandler() {},
    logoutHandler: async (userRole) => {},
    confirmLogoutHandler(userRole) {},
    clearError(): any {},
    clearSuccess(): any {},
  },
});

function AppContextProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, InitialState);
  const { getApi, deleteApi } = Api();
  const navigate = useNavigate();
  const location = useLocation();
  const authMode = useMemo(() => resolveAuthMode(), []);
  const globalLoadingCountRef = useRef(0);

  const getLogoutUserType = (userRole?: unknown): UserType | undefined => {
    return userRole === UserType.HYRE ||
      userRole === UserType.USER ||
      userRole === UserType.INTERNATIONAL_CARGO_VENDOR
      ? userRole
      : undefined;
  };

  const getLogoutRedirect = (userRole?: unknown, returnUrl?: string | null) => {
    const logoutUserType = getLogoutUserType(userRole);
    const basePath = PageLinks.auth.login;
    const search = new URLSearchParams();

    if (logoutUserType) {
      search.set(QueryNames.USER_TYPE, logoutUserType);
    }

    if (returnUrl) {
      search.set(QueryNames.RETURN_URL, returnUrl);
    }

    const queryString = search.toString();
    return queryString ? `${basePath}?${queryString}` : basePath;
  };

  const handleSessionExpired = useCallback(
    (message?: string) => {
      clearVendorDomainSession();
      const hadActiveSession = Boolean(state.isAuthenticated || state.userDetails);
      dispatch({ type: AppReducerActionEnum.LOGOUT });
      if (message && hadActiveSession) {
        dispatch({ type: AppReducerActionEnum.SET_ERROR, payload: message });
      }
      const currentReturnUrl = getSanitizedReturnUrl(
        `${location.pathname}${location.search}${location.hash}`
      );
      navigate(
        getLogoutRedirect(
          state.userDetails?.userType || authMode.userType,
          currentReturnUrl ?? undefined
        ),
        {
          replace: true,
        }
      );
    },
    [
      authMode.userType,
      location.hash,
      location.pathname,
      location.search,
      navigate,
      state.isAuthenticated,
      state.userDetails,
    ]
  );
  // Handlers
  const Handlers = {
    setLoading: (isLoading: boolean) => {
      if (isLoading) {
        globalLoadingCountRef.current += 1;
      } else {
        globalLoadingCountRef.current = Math.max(0, globalLoadingCountRef.current - 1);
      }
      dispatch({
        type: AppReducerActionEnum.SET_LOADING,
        payload: globalLoadingCountRef.current > 0,
      });
    },

    withLoading: async <T,>(task: () => Promise<T>): Promise<T> => {
      Handlers.setLoading(true);
      try {
        return await task();
      } finally {
        Handlers.setLoading(false);
      }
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
        const currentUserType = res?.data?.userType;
        const userTypeError = getDomainUserTypeValidationError(authMode.mode, currentUserType);
        if (userTypeError) {
          throw new Error(userTypeError);
        }
        if (authMode.isVendorMode) {
          const vendorSession = getVendorDomainSession();
          const expectedVendorId = vendorSession?.vendorId || vendorSession?.loginSpace;
          const currentVendorId = getVendorIdFromCurrentProfile(res?.data);
          if (!isVendorAllowedForDomain(expectedVendorId, currentVendorId)) {
            throw new Error("Session does not belong to this vendor domain.");
          }
        } else {
          clearVendorDomainSession();
        }
        Handlers.setUserDetails(res?.data);
        Handlers.setAuthenticated(true);
      } catch (err) {
        if (authMode.isVendorMode && authMode.slug) {
          clearVendorDomainSession();
          try {
            await resolveVendorDomainSession(authMode, async (slug) => {
              const res = await getApi(ApiUrl.vendor.get_validateSlug(slug));
              return {
                exists: Boolean(res?.data?.exists),
                loginSpace: res?.data?.loginSpace,
                vendorId: res?.data?.vendorId,
                vendorName: res?.data?.vendorName,
                vendorLogo: res?.data?.vendorLogo,
              };
            });
          } catch {
            // Ignore vendor-domain bootstrap validation failures here.
          }
        } else {
          clearVendorDomainSession();
        }
        Handlers.setUserDetails(null);
        Handlers.setAuthenticated(false);
      } finally {
        Handlers.setAuthenticating(false);
      }
    },
    logoutHandler: async (userRole?: UserType) => {
      try {
        trackHyreAnalyticsEvent({
          eventName: "auth_logout",
          environment: resolveAnalyticsEnvironment(),
          routePath:
            typeof window !== "undefined"
              ? `${window.location.pathname}${window.location.search}${window.location.hash}`
              : "",
          routeTitle: typeof document !== "undefined" ? document.title : undefined,
          userId: state.userDetails?._id,
          vendorId: state.userDetails?.vendor?._id,
          userType: state.userDetails?.userType,
        });

        await Handlers.withLoading(async () => {
          await deleteApi(ApiUrl.auth.delete_logout);
        });
        Handlers?.logout();
        navigate(getLogoutRedirect(userRole), { replace: true });
      } catch (err) {
        Handlers?.setError(err?.message);
      } finally {
        clearVendorDomainSession();
        Handlers?.setAuthenticated(false);
      }
    },
    confirmLogoutHandler: (userRole?: UserType) => {
      MyConfirm({
        title: "Confirm logout",
        content: "Are you sure you want to logout?",
        okText: "Logout",
        cancelText: "Cancel",
        okButtonProps: { danger: true },
        onOk: async () => {
          await Handlers.logoutHandler(userRole);
        },
      });
    },
  };

  useEffect(() => {
    return addSessionExpiredListener((detail) => {
      handleSessionExpired(detail?.message ?? "Login expired");
    });
  }, [handleSessionExpired]);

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
