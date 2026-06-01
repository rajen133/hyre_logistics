import { AccessPolicyEnum, AppIconType, PackageStatusEnum } from "interfaces";
import type { TableColumnProps } from "antd";
import * as React from "react";

export interface INavigationItem {
  name: string; // Navigation title
  path?: string; // Page link
  icon?: AppIconType;
  showInMenu?: boolean; // show in tab; not inside more
  hideFromMenuInSmScreen?: boolean;
  accessRequirement?: AccessPolicyEnum;
}

export type ITableColumns<Type> = TableColumnProps<Type>;

interface SelectOptionType {
  disabled?: boolean;
  className?: string;
  title?: string;
  [name: string]: unknown;
}
export interface ISelectOption extends SelectOptionType {
  label?: string | React.ReactNode;
  value?: string | number | null;
  children?: Omit<SelectOptionType, "children">[];
}

export interface ICallbackFunction {
  onSuccess?(res: ICallbackResponse): Promise<void>;
  onError?(error: ICallbackError): Promise<void>;
}

export interface ICallbackResponse {
  _id?: string;
  accessToken?: string;
  activity?: string;
  data?: unknown;
  email?: string;
  hash?: string;
  message?: string;
  mode?: "create" | "update";
  refreshToken?: string;
  success?: boolean;
  userType?: string;
  workspace?: string | { _id?: string };
  workspaceID?: string;
  workspaceId?: string;
  loginSpace?: string;
  vendorId?: string;
  config?: {
    payment_url?: string;
  };
  transaction?: {
    _id?: string;
  };
  courier?: {
    order?: {
      _id?: string;
      status?: PackageStatusEnum;
    };
  };
}

export interface ICallbackError {
  message?: string;
  data?: string[];
  payload?: Record<string, unknown>;
  status?: number;
}

export interface IPaginateData<T> {
  docs: T[];
  totalDocs: number;
  offset: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: undefined;
  nextPage: undefined;
}

export interface IContext<TList, TDetails> {
  lists?: TList;
  details?: TDetails;
  currentPage?: number;
  isLoading?: boolean;
  isDetailsLoading?: boolean;
  getListHandler?(query?: IGetApiQuery): Promise<void>;
  getDetailsHandler?(id: string | Record<string, string>, query?: IGetApiQuery): Promise<void>;
  editHandler?(payload: unknown, cb?: ICallbackFunction): Promise<void>;
  deleteHandler?(id: string, cb?: ICallbackFunction): Promise<void>;
  toggleVisibility?(id: string, visibilityStatus: unknown, cb?: ICallbackFunction): Promise<void>;
}

export interface IAuditMetadata {
  createdAt?: Date;
  isActive?: boolean;
  updatedAt?: Date;
}

export interface IGetApiQuery {
  havePagination?: boolean;
  pageSize?: number;
  page?: number;
  savePrevState?: boolean;
  resetOnLoad?: boolean;
  [Key: string]: unknown;
}

export interface ISetting {
  systemOn: boolean;
  packageAlertNotification: {
    enabled: boolean;
    slackWebhookUrl: string;
  };
  contactNotification: {
    recipientEmails: string[] | string;
    slackWebhookUrl: string;
  };
  referral: {
    isActivated: boolean;
    isUnlimited: boolean;
    referredPoint: number;
    referrerPoint: number;
  };
  aws: {
    key: string;
    region: string;
    secret: string;
    s3: {
      region: string;
      storageBucket: string;
    };
    ses: {
      otpEmailAddress: string;
      region: string;
      systemEmailAddress: string;
    };
  };
  socialMedia: {
    email: {
      email: string;
    };
    google: { clientSecret: string; clientID: string };
    twitter: { bearerToken: string; clientID: string; clientSecret: "" };
  };
  esewa: {
    productKey: string;
    secretKey: string;
  };
  sms: {
    shallSMSSendToCustomer: boolean;
    shallSMSSendToVendor: boolean;
  };
  kyc: {
    phoneNumberVerificationMandatory: boolean;
  };
}

export interface ICustomerSettings {
  kyc: {
    phoneNumberVerificationMandatory: boolean;
  };
}
