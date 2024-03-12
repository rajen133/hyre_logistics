import {
  HandlerCallbackInterface,
  LibrarySettingInterface,
  UserInterface,
} from "interfaces";

export interface AppContextInterface {
  state: {
    isLoading: boolean;
    isError: boolean;
    isInfo: boolean;
    isActionSuccess: boolean;
    isAuthenticated: boolean;
    isAuthLoading: boolean;
    successMessage: string;
    errorMessage: string;
    infoMessage: string;
    profileDetails: UserInterface;
    activeYear: string;
    fiscalActiveYear: string;
    librarySettings: Partial<LibrarySettingInterface>;
  };
  handlers: {
    logoutHandler();
    loginHandler(token: string);
    setLoadingState(status: boolean);
    setAuthLoadingState(status: boolean);
    setSuccessState(flag: boolean, message?: string);
    setErrorState(flag: boolean, message?: string);
    setInfoState(flag: boolean, message?: string);
    getCurrentProfileHandler();
    setActiveYearHandler(yearID: string, isFiscalYear?: boolean);
    getLibrarySettingHandler();
    changePasswordHandler(values, callback: HandlerCallbackInterface);
  };
}
