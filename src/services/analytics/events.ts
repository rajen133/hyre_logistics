import { CountryType, KycStatusEnum, UserType } from "interfaces";

export type AnalyticsEnvironment = "local" | "staging" | "production";
export type AnalyticsPaymentProvider = "khalti" | "connectips" | "esewa";

export interface IAnalyticsBaseContext {
  environment: AnalyticsEnvironment;
  routePath: string;
  routeTitle?: string;
  userId?: string;
  vendorId?: string;
  userType?: UserType;
}

export interface IOrderAnalyticsContext extends IAnalyticsBaseContext {
  sourceCountry?: CountryType;
  destinationCountry?: CountryType;
}

export interface IPageViewEvent extends IAnalyticsBaseContext {
  eventName: "page_view";
}

export interface IAuthLoginStartedEvent extends IAnalyticsBaseContext {
  eventName: "auth_login_started";
  authMethod?: "otp" | "google";
}

export interface IAuthLoginSucceededEvent extends IAnalyticsBaseContext {
  eventName: "auth_login_succeeded";
  authMethod?: "otp" | "google";
}

export interface IAuthLoginFailedEvent extends IAnalyticsBaseContext {
  eventName: "auth_login_failed";
  authMethod?: "otp" | "google";
  errorCode?: string;
}

export interface IAuthLogoutEvent extends IAnalyticsBaseContext {
  eventName: "auth_logout";
}

export interface IOrderFlowStartedEvent extends IOrderAnalyticsContext {
  eventName: "order_flow_started";
}

export interface IOrderCourierSelectedEvent extends IOrderAnalyticsContext {
  eventName: "order_courier_selected";
  courierRateID?: string;
}

export interface IConsigneeFilledEvent extends IOrderAnalyticsContext {
  eventName: "consignee_filled";
}

export interface IConsigneeFilledStartedEvent extends IOrderAnalyticsContext {
  eventName: "consignee_filled_started";
}

export interface IShipperFilledStartedEvent extends IOrderAnalyticsContext {
  eventName: "shipper_filled_started";
}

export interface IShipperFilledEvent extends IOrderAnalyticsContext {
  eventName: "shipper_filled";
}

export interface IOrderSubmittedEvent extends IOrderAnalyticsContext {
  eventName: "order_submitted";
  orderId?: string;
  courierRateID?: string;
}

export interface IOrderSubmissionFailedEvent extends IOrderAnalyticsContext {
  eventName: "order_submission_failed";
  courierRateID?: string;
  errorCode?: string;
}

export interface IPaymentStartedEvent extends IOrderAnalyticsContext {
  eventName: "payment_started";
  orderId?: string;
  paymentProvider?: AnalyticsPaymentProvider;
  amountBucket?: "small" | "medium" | "large";
}

export interface IPaymentSucceededEvent extends IOrderAnalyticsContext {
  eventName: "payment_succeeded";
  orderId?: string;
  paymentProvider?: AnalyticsPaymentProvider;
}

export interface IPaymentFailedEvent extends IOrderAnalyticsContext {
  eventName: "payment_failed";
  orderId?: string;
  paymentProvider?: AnalyticsPaymentProvider;
  errorCode?: string;
}

export interface IWalletLoadClickedEvent extends IAnalyticsBaseContext {
  eventName: "wallet_load_clicked";
  paymentProvider?: AnalyticsPaymentProvider;
  amountBucket?: "small" | "medium" | "large";
}

export interface IWalletLoadCompletedEvent extends IAnalyticsBaseContext {
  eventName: "wallet_load_completed";
  paymentProvider?: AnalyticsPaymentProvider;
  amountBucket?: "small" | "medium" | "large";
}

export interface IKycStartedEvent extends IAnalyticsBaseContext {
  eventName: "kyc_started";
}

export interface IKycSubmittedEvent extends IAnalyticsBaseContext {
  eventName: "kyc_submitted";
}

export interface IKycStatusChangedEvent extends IAnalyticsBaseContext {
  eventName: "kyc_status_changed";
  kycStatus: KycStatusEnum;
}

export interface ICtaClickedEvent extends IAnalyticsBaseContext {
  eventName: "cta_clicked";
  ctaName: string;
  ctaLocation?: string;
}

export interface IFormSubmittedEvent extends IAnalyticsBaseContext {
  eventName: "form_submitted";
  formName: string;
}

export interface IFormValidationFailedEvent extends IAnalyticsBaseContext {
  eventName: "form_validation_failed";
  formName: string;
  fieldCount?: number;
}

export type HyreAnalyticsEvent =
  | IPageViewEvent
  | IAuthLoginStartedEvent
  | IAuthLoginSucceededEvent
  | IAuthLoginFailedEvent
  | IAuthLogoutEvent
  | IOrderFlowStartedEvent
  | IOrderCourierSelectedEvent
  | IConsigneeFilledStartedEvent
  | IConsigneeFilledEvent
  | IShipperFilledStartedEvent
  | IShipperFilledEvent
  | IOrderSubmittedEvent
  | IOrderSubmissionFailedEvent
  | IPaymentStartedEvent
  | IPaymentSucceededEvent
  | IPaymentFailedEvent
  | IWalletLoadClickedEvent
  | IWalletLoadCompletedEvent
  | IKycStartedEvent
  | IKycSubmittedEvent
  | IKycStatusChangedEvent
  | ICtaClickedEvent
  | IFormSubmittedEvent
  | IFormValidationFailedEvent;

export const HYRE_ANALYTICS_EVENT_NAMES: HyreAnalyticsEvent["eventName"][] = [
  "page_view",
  "auth_login_started",
  "auth_login_succeeded",
  "auth_login_failed",
  "auth_logout",
  "order_flow_started",
  "order_courier_selected",
  "consignee_filled_started",
  "consignee_filled",
  "shipper_filled_started",
  "shipper_filled",
  "order_submitted",
  "order_submission_failed",
  "payment_started",
  "payment_succeeded",
  "payment_failed",
  "wallet_load_clicked",
  "wallet_load_completed",
  "kyc_started",
  "kyc_submitted",
  "kyc_status_changed",
  "cta_clicked",
  "form_submitted",
  "form_validation_failed",
];
