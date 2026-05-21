import {
  IBadge,
  ICommodity,
  ICoupon,
  CouponStatusEnum,
  DeliveryLocationTypeEnum,
  IDeliveryLocation,
  IDeliveryType,
  ISetting,
  IUser,
  IVendor,
  CarrierInterface,
  UserType,
  IRestrictedGroup,
} from "interfaces";

export interface IAppState {
  isLoading: boolean;
  isAuthenticating: boolean;
  isAuthenticated: boolean;
  showWalletBalance: boolean;
  isError: boolean;
  error: string;
  isSuccess: boolean;
  successMessage: string;
  userDetails: IUser;
  setting: ISetting;
  count?: {
    notificationCount: number;
    threadCount: number;
  };
}

export interface IOptionContext {
  options: {
    vendors: IVendor[];
    badges: IBadge[];
    commodity: ICommodity[];
    deliveryTypes: IDeliveryType[];
    coupons: ICoupon[];
    deliveryPartner: IVendor[];
    carriers: CarrierInterface[];
    restrictedGroups: IRestrictedGroup[];
    deliveryLocations: IDeliveryLocation[];
  };
  optionObject: {
    vendorObject: Record<string, IVendor>;
    badgeObject: Record<string, IBadge>;
    deliveryTypeObject: Record<string, IDeliveryType>;
    commodityObject: Record<string, ICommodity>;
    couponObject: Record<string, ICoupon>;
    restrictedGroupObject: Record<string, IRestrictedGroup>;
    deliveryLocationObject: Record<string, IDeliveryLocation>;
  };
  handlers: {
    getVendorOptions(): Promise<void>;
    getDeliveryPartnerOptions(): Promise<void>;
    getCouponOptions(filters?: {
      activityID?: string;
      toggleStatus?: "on" | "off";
      page?: number;
      pageSize?: number;
      status?: CouponStatusEnum;
    }): Promise<void>;
    getCommodityOptions(): Promise<void>;
    getBadgeOptions(): Promise<void>;
    getDeliveryTypeOptions(): Promise<void>;
    getCarrierOptions(): Promise<void>;
    getRestrictedGroupOptions(): Promise<void>;
    getDeliveryLocationOptions(filters?: {
      toggleStatus?: "on" | "off";
      nodeType?: DeliveryLocationTypeEnum;
      includeIDs?: string[];
    }): Promise<void>;
  };
}
export interface IAppContext extends IAppState {
  handler: {
    setLoading(state: boolean): void;
    withLoading<T>(task: () => Promise<T>): Promise<T>;
    setShowWalletBalance(state: boolean): void;
    setAuthenticating(state: boolean): void;
    setAuthenticated(state: boolean): void;
    setError(message: string): void;
    setSuccess(message: string): void;
    getCurrentHandler(): Promise<void>;
    getSettingsHandler(): Promise<void>;
    getCountHandler(): Promise<void>;
    logoutHandler(userRole?: UserType): Promise<any>;
    confirmLogoutHandler(userRole?: UserType): void;
    clearError(): any;
    clearSuccess(): any;
  };
}

export enum AppReducerActionEnum {
  SET_LOADING = "SET_LOADING",
  SET_SETTING = "SET_SETTING",
  SET_COUNT = "SET_COUNT",
  SET_SHOW_WALLET_BALANCE = "SET_SHOW_WALLET_BALANCE",
  SET_AUTHENTICATING = "SET_AUTHENTICATING",
  SET_AUTHENTICATED = "SET_AUTHENTICATED",
  SET_ERROR = "SET_ERROR",
  LOGOUT = "LOGOUT",
  SET_USER_DETAILS = "SET_USER_DETAILS",
  CLEAR_SUCCESS = "CLEAR_SUCCESS",
  SET_SUCCESS = "SET_SUCCESS",
  CLEAR_ERROR = "CLEAR_ERROR",
}
