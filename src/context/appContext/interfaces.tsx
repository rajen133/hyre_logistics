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
    havePageError: boolean;
    pageErrorMessage: string;
    pageLimit: number;
  };
  handlers: {
    setPageLimitHandler(limit: number): any;
    logoutHandler(): any;
    loginHandler(token: string): any;
    setLoadingState(status: boolean): any;
    setAuthLoadingState(status: boolean): any;
    setSuccessState(flag: boolean, message?: string): any;
    setErrorState(flag: boolean, message?: string): any;
    setInfoState(flag: boolean, message?: string): any;
    setPageErrorHandler(flag: boolean, message?: string): any;
    getCurrentProfileHandler(): any;
    setActiveYearHandler(yearID: string, isFiscalYear?: boolean): any;
    getLibrarySettingHandler(): any;
    changePasswordHandler(values: any, callback: HandlerCallbackInterface): any;
    editUserPreferenceHandler(
      values: any,
      callback: HandlerCallbackInterface,
    ): any;
    uploadProfileImageHandler(
      values: any,
      callback: HandlerCallbackInterface,
    ): any;
  };
}
