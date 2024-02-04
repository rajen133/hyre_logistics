import React, { createContext, useEffect, useState } from "react";

import { toast, ToastContainer } from "react-toastify";

import { apiUrl, clearAuthToken, getAuthToken, setAuthToken } from "utils";
import { AuthTokenENUM, UserInterface } from "interfaces";
import { useNavigate } from "react-router-dom";
import { Loader } from "components";
import { PageLinks } from "routes";
import { Api } from "services";
import { useConfirmHook } from "hooks";

import { AppContextInterface } from "./interfaces";

export const AppContext = createContext<AppContextInterface>({
  state: {
    profileDetails: null,
    isActionSuccess: false,
    isError: false,
    successMessage: "",
    errorMessage: "",
    infoMessage: "",
    isAuthenticated: false,
    isLoading: false,
    isAuthLoading: false,
    isInfo: false,
    activeYear: "",
  },
  handlers: {
    setAuthLoadingState(status: boolean) {},
    getCurrentProfileHandler() {},
    logoutHandler() {},
    setErrorState(flag: boolean, message?: string) {},
    setInfoState(flag: boolean, message?: string) {},
    setLoadingState(status: boolean) {},
    setSuccessState(flag: boolean, message?: string) {},
    loginHandler(token) {},
    setActiveYearHandler(yearID) {},
  },
});

const AppProvider = ({ children }) => {
  const [isLoading, setLoading] = useState(false);
  const [isError, setError] = useState(false);
  const [isInfo, setInfo] = useState(false);
  const [isActionSuccess, setActionSuccess] = useState(false);
  const [isAuthenticated, setAuthenticated] = useState(false);
  const [isAuthLoading, setAuthLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [infoMessage, setInfoMessage] = useState<string>("");
  const [activeYear, setActiveYear] = useState<string>("");
  const [profileDetails, setProfileDetails] = useState<UserInterface>(null);
  const { confirm } = useConfirmHook();
  const navigate = useNavigate();

  const { getApi } = Api();

  const logoutRedirectHandler = () => {
    navigate(PageLinks.auth.login);
  };

  const getCurrentProfileHandler = async () => {
    try {
      const res = await getApi(apiUrl?.auth?.get_currentUser);
      const data = res?.data;
      setProfileDetails(data);
      setAuthenticated(true);
    } catch (error) {
      setErrorState(true, error?.message);
    }
  };

  const authCheckHandler = async () => {
    try {
      if (getAuthToken()) {
        setAuthLoading(true);
        await getCurrentProfileHandler();
      } else {
        logoutRedirectHandler();
      }
    } catch (err) {
      // setErrorState(true, err?.message);
    } finally {
      setAuthLoading(false);
    }
  };
  useEffect(() => {
    (async () => {
      await authCheckHandler();
    })();
  }, []);

  // dispatch handlers
  const loginHandler = async (token: string) => {
    setAuthToken(token);
    await authCheckHandler();
  };
  const setActiveYearHandler = (yearID: string) => {
    if (!yearID) return;
    setActiveYear(yearID);
  };

  useEffect(() => {
    if (isActionSuccess) {
      toast.success(successMessage, {
        onClose: () => setSuccessState(false, ""),
      });
    }
    if (isError) {
      toast.error(errorMessage, {
        onClose: () => setErrorState(false, ""),
      });
    }
    if (isInfo) {
      toast.info(infoMessage, {
        onClose: () => setInfoState(false, ""),
      });
    }
  }, [isError, isActionSuccess, isInfo]);

  const logoutHandler = async () => {
    try {
      const isConfirm = await confirm("Are you sure?");
      if (!isConfirm) return;
      setProfileDetails(null);
      setLoading(true);
      clearAuthToken(AuthTokenENUM.accessToken);
      setAuthenticated(false);
      logoutRedirectHandler();
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const setErrorState = (flag: boolean, message: string) => {
    setError(flag);
    setErrorMessage(message);
  };
  const setInfoState = (flag: boolean, message: string) => {
    setInfo(flag);
    setInfoMessage(message);
  };
  const setLoadingState = (flag: boolean) => {
    setLoading(flag);
  };

  const setSuccessState = (flag: boolean, message: string) => {
    setActionSuccess(flag);
    setSuccessMessage(message);
  };
  const setAuthLoadingState = (flag: boolean) => {
    setAuthLoading(flag);
  };

  const contextValue = {
    state: {
      isLoading,
      isError,
      isActionSuccess,
      isAuthenticated,
      isAuthLoading,
      errorMessage,
      infoMessage,
      successMessage,
      profileDetails,
      isInfo,
      activeYear,
    },
    handlers: {
      loginHandler,
      logoutHandler,
      setLoadingState,
      setAuthLoadingState,
      setSuccessState,
      setErrorState,
      getCurrentProfileHandler,
      setInfoState,
      setActiveYearHandler,
    },
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
      {isLoading && <Loader />}
      <ToastContainer autoClose={5000} position={"bottom-right"} />
    </AppContext.Provider>
  );
};

export default AppProvider;
