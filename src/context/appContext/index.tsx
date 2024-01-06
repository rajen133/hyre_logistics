import React, { createContext, useContext, useEffect, useState } from "react";

import { toast, ToastContainer } from "react-toastify";

import { apiUrl, clearAuthToken, getAuthToken, setAuthToken } from "utils";
import {
  AuthTokenENUM,
  UserInterface,
  YearEnumStatus,
  UserPreferenceInterface,
} from "interfaces";
import { useNavigate } from "react-router-dom";
import { Loader } from "components";
import { PageLinks } from "routes";
import { Api } from "services";

import { AppContextInterface } from "./interfaces";
import { OptionContext } from "../optionContext";
import { useConfirmHook } from "../../hooks";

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
    userPreferences: null,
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
    getUserPreferencesHandler() {},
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
  const [userPreferences, setUserPreferences] =
    useState<UserPreferenceInterface>(null);
  const { confirm } = useConfirmHook();
  const navigate = useNavigate();
  const {
    options: { yearOptions },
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

  const getUserPreferencesHandler = async () => {
    try {
      const res = await getApi(apiUrl?.auth.get_preference);
      setUserPreferences(res?.data);
    } catch (error) {
      setErrorState(true, error?.message);
    } finally {
    }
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
        await Promise.all([
          getUserPreferencesHandler(),
          getCurrentProfileHandler(),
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
      // setErrorState(true, err?.message);
    } finally {
    }
  };
  useEffect(() => {
    (async () => {
      await authCheckHandler();
    })();
  }, [isAuthenticated]);
  //set active year
  useEffect(() => {
    if (isAuthenticated && yearOptions?.length > 0) {
      const activeYear = yearOptions?.find(
        (e) => e?.status === YearEnumStatus.ACTIVE
      );
      if (activeYear) {
        setActiveYear(activeYear?.id);
      }
    }
  }, [isAuthenticated, yearOptions]);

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
      setUserPreferences(null);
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
      userPreferences,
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
      getUserPreferencesHandler,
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
