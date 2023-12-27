import React, { useContext } from "react";
import { createContext, useEffect, useState } from "react";

import { toast, ToastContainer } from "react-toastify";

import { clearAuthToken, getAuthToken, setAuthToken, apiUrl } from "utils";
import { AuthTokenENUM, UserInterface } from "interfaces";
import { useNavigate } from "react-router-dom";
import { Loader } from "components";
import { PageLinks } from "routes";
import { Api } from "services";

import { AppContextInterface } from "./interfaces";
import { OptionContext } from "../optionContext";
import { useFormSaveHook } from "../../hooks";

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
  const [profileDetails, setProfileDetails] = useState<UserInterface>(null);
  const navigate = useNavigate();
  const { clearFormDataHandler } = useFormSaveHook();
  const {
    handlers: {
      getInformationHandler,
      getSectionOptionsHandler,
      getGradeOptionsHandler,
      getHouseOptionsHandler,
      getYearOptionsHandler,
      getBankOptionsHandler,
      getSubjectOptionsHandler,
      getExamTypeOptionsHandler,
      getExamOptionsHandler,
      getQuestionCategoryOptionsHandler,
    },
  } = useContext(OptionContext);
  const { getApi } = Api();

  const logoutRedirectHandler = () => {
    navigate(PageLinks.auth.login);
  };

  const getCurrentProfileHandler = async () => {
    try {
      setAuthLoading(true);

      const res = await getApi(apiUrl?.auth?.get_currentUser);
      setProfileDetails(res?.data);
      setAuthenticated(true);
    } catch (error) {
      setErrorState(true, error?.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const authCheckHandler = async () => {
    try {
      if (getAuthToken()) {
        await getCurrentProfileHandler();
        await Promise.all([
          getInformationHandler(),
          getSectionOptionsHandler(),
          getGradeOptionsHandler(),
          getHouseOptionsHandler(),
          getYearOptionsHandler(),
          getBankOptionsHandler(),
          getSubjectOptionsHandler(),
          getExamTypeOptionsHandler(),
          getExamOptionsHandler(),
          getQuestionCategoryOptionsHandler(),
        ]);
      } else {
        logoutRedirectHandler();
      }
    } catch (err) {
      clearFormDataHandler();
      // setErrorState(true, err?.message);
    } finally {
    }
  };
  useEffect(() => {
    (async () => {
      await authCheckHandler();
    })();
  }, [isAuthenticated]);

  // dispatch handlers
  const loginHandler = async (token: string) => {
    setAuthToken(token);
    await authCheckHandler();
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
      setLoading(true);
      clearAuthToken(AuthTokenENUM.accessToken);
      setAuthenticated(false);
      logoutRedirectHandler();
      clearFormDataHandler();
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
