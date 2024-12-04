import React, { createContext, useEffect, useState } from "react";

import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

import { apiUrl, clearAuthToken, getAuthToken, setAuthToken } from "utils";
import {
  AuthTokenENUM,
  HandlerCallbackInterface,
  LibrarySettingInterface,
  UserInterface,
} from "interfaces";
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
    fiscalActiveYear: "",
    librarySettings: undefined,
    havePageError: false,
    pageErrorMessage: "",
    pageLimit: 10,
  },
  handlers: {
    setPageLimitHandler(limit) {},
    setPageErrorHandler(flag: boolean, message?: string): any {},
    setAuthLoadingState(status: boolean) {},
    getCurrentProfileHandler() {},
    logoutHandler() {},
    setErrorState(flag: boolean, message?: string) {},
    setInfoState(flag: boolean, message?: string) {},
    setLoadingState(status: boolean) {},
    setSuccessState(flag: boolean, message?: string) {},
    loginHandler(token) {},
    setActiveYearHandler(yearID) {},
    getLibrarySettingHandler() {},
    changePasswordHandler(payload, callback) {},
    editUserPreferenceHandler(payload, callback): any {},
    uploadProfileImageHandler(values, callback) {},
  },
});

const AppProvider = ({ children }) => {
  const [isLoading, setLoading] = useState(false);
  const [havePageError, setPageError] = useState(false);
  const [pageErrorMessage, setPageErrorMessage] = useState("");
  const [isError, setError] = useState(false);
  const [isInfo, setInfo] = useState(false);
  const [pageLimit, setPageLimit] = useState(10);
  const [isActionSuccess, setActionSuccess] = useState(false);
  const [isAuthenticated, setAuthenticated] = useState(false);
  const [isAuthLoading, setAuthLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [infoMessage, setInfoMessage] = useState<string>("");
  const [activeYear, setActiveYear] = useState<string>("");
  const [fiscalActiveYear, setFiscalActiveYear] = useState<string>("");
  const [profileDetails, setProfileDetails] = useState<UserInterface>(null);
  const [librarySettings, setLibrarySettings] =
    useState<Partial<LibrarySettingInterface>>(undefined);
  const { confirm } = useConfirmHook();
  const navigate = useNavigate();

  const { getApi, postApi, putApi } = Api();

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
      await logoutHandler(false);
      // setErrorState(true, error?.message);
    }
  };
  const getLibrarySettingHandler = async () => {
    try {
      let res = await getApi(apiUrl.librarySettings.get_setting, {});
      const data = res?.data;
      let payload = {};
      data?.forEach((e) => {
        payload[e?.title] =
          typeof e?.value === "string" ? parseInt(e?.value) : e?.value;
      });
      setLibrarySettings(payload);
    } catch (err) {
      setErrorState(true, err?.message);
    } finally {
    }
  };

  const authCheckHandler = async () => {
    try {
      if (getAuthToken()) {
        setAuthLoading(true);
        await Promise.all([getCurrentProfileHandler()]);
      }
    } catch (err) {
      // setErrorState(true, err?.message);
    } finally {
      setAuthLoading(false);
    }
  };
  const changePasswordHandler = async (
    values: any,
    callback: HandlerCallbackInterface,
  ) => {
    try {
      setLoadingState(true);
      const isConfirm = await confirm("Do you want to change your password?");
      if (!isConfirm) {
        return;
      }
      const res = await postApi(apiUrl.auth.post_changePassword, values);
      setAuthToken(res?.data?.token, AuthTokenENUM.accessToken);
      if (callback?.onSuccess) {
        callback?.onSuccess({});
      }
    } catch (error) {
      setErrorState(true, error?.error?.message || error?.message);
    } finally {
      setLoadingState(false);
    }
  };
  const setPageErrorHandler = (state: boolean, message: string) => {
    setPageError(state);
    setPageErrorMessage(message);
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
  const setActiveYearHandler = (yearID: string, isFiscalYear?: boolean) => {
    if (!yearID) return;
    if (isFiscalYear) {
      setFiscalActiveYear(yearID);
    } else {
      setActiveYear(yearID);
    }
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

  const logoutHandler = async (askConfirm: boolean = true) => {
    try {
      if (askConfirm) {
        const isConfirm = await confirm("Are you sure?");
        if (!isConfirm) return;
      }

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
  const setPageLimitHandler = (limit: number) => {
    setPageLimit(limit);
  };

  const editUserPreferenceHandler = async (
    values: any,
    callback: HandlerCallbackInterface,
  ) => {
    try {
      const res = await postApi(apiUrl.auth.post_preference, values);
      await getCurrentProfileHandler();
      if (callback?.onSuccess) {
        callback?.onSuccess(res?.data);
      }
    } catch (error) {
    } finally {
    }
  };
  const uploadProfileImageHandler = async (
    values: any,
    callback: HandlerCallbackInterface,
  ) => {
    try {
      const res = await putApi(
        values?.staff_id
          ? apiUrl.staff.put_uploadProfileImage
          : apiUrl.student.put_uploadProfileImage,
        values,
      );
      await getCurrentProfileHandler();
      if (callback?.onSuccess) {
        callback?.onSuccess(res?.data);
      }
    } catch (error) {
    } finally {
    }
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
      fiscalActiveYear,
      librarySettings,
      havePageError,
      pageErrorMessage,
      pageLimit,
    },
    handlers: {
      setPageLimitHandler,
      loginHandler,
      logoutHandler,
      setLoadingState,
      setAuthLoadingState,
      setSuccessState,
      setErrorState,
      getCurrentProfileHandler,
      setInfoState,
      setActiveYearHandler,
      getLibrarySettingHandler,
      changePasswordHandler,
      setPageErrorHandler,
      editUserPreferenceHandler,
      uploadProfileImageHandler,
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
