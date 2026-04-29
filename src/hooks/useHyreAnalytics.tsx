import { useCallback } from "react";
import { CountryType, KycStatusEnum } from "interfaces";
import { useAnalytics } from "./useAnalytics";
import {
  consumePendingPaymentContext,
  consumePendingWalletLoadContext,
  getAmountBucket,
  resolveAnalyticsPaymentProvider,
  setPendingPaymentContext,
  setPendingWalletLoadContext,
} from "../services/analytics/tracker";
import { HyreAnalyticsEvent, IAnalyticsBaseContext } from "../services/analytics/eventCatalog";

interface IPaymentAnalyticsContext extends IOrderContext {
  orderId?: string;
  paymentProvider?: string | null;
  amount?: number | string | null;
}

interface IWalletLoadAnalyticsContext {
  amount?: number | string | null;
  paymentProvider?: string | null;
}

interface IAuthAnalyticsContext {
  authMethod?: "otp" | "google";
  errorCode?: string;
}

interface IKycStatusAnalyticsContext {
  kycStatus: KycStatusEnum;
}

interface ICtaAnalyticsContext {
  ctaName: string;
  ctaLocation?: string;
  vendorId?: string;
}

interface IFormAnalyticsContext {
  formName: string;
  vendorId?: string;
}

interface IFormValidationAnalyticsContext extends IFormAnalyticsContext {
  fieldCount?: number;
}

type IOrderContext = {
  sourceCountry?: CountryType;
  destinationCountry?: CountryType;
  vendorId?: string;
};

type AnalyticsEventDraft = Partial<IAnalyticsBaseContext> & {
  eventName: HyreAnalyticsEvent["eventName"];
  [key: string]: unknown;
};

export function useHyreAnalytics() {
  const { buildBaseContext, track } = useAnalytics();

  const emit = useCallback(
    (event: AnalyticsEventDraft, overrides: Partial<IAnalyticsBaseContext> = {}) => {
      track({
        ...buildBaseContext(overrides),
        ...event,
      } as HyreAnalyticsEvent);
    },
    [buildBaseContext, track]
  );

  const emitOrderEvent = useCallback(
    (event: AnalyticsEventDraft & IOrderContext) => {
      emit(event, {
        vendorId: event.vendorId,
      });
    },
    [emit]
  );

  const trackPageView = useCallback(() => {
    emit({ eventName: "page_view" });
  }, [emit]);

  const trackCtaClicked = useCallback(
    (context: ICtaAnalyticsContext) => {
      emit(
        {
          eventName: "cta_clicked",
          ctaName: context.ctaName,
          ctaLocation: context.ctaLocation,
        },
        { vendorId: context.vendorId }
      );
    },
    [emit]
  );

  const trackFormSubmitted = useCallback(
    (context: IFormAnalyticsContext) => {
      emit(
        {
          eventName: "form_submitted",
          formName: context.formName,
        },
        { vendorId: context.vendorId }
      );
    },
    [emit]
  );

  const trackFormValidationFailed = useCallback(
    (context: IFormValidationAnalyticsContext) => {
      emit(
        {
          eventName: "form_validation_failed",
          formName: context.formName,
          fieldCount: context.fieldCount,
        },
        { vendorId: context.vendorId }
      );
    },
    [emit]
  );

  const trackOrderFlowStarted = useCallback(
    (context: IOrderContext) => {
      emitOrderEvent({
        eventName: "order_flow_started",
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        vendorId: context.vendorId,
      });
    },
    [emitOrderEvent]
  );

  const trackOrderCourierSelected = useCallback(
    (context: IOrderContext & { courierRateID?: string }) => {
      emitOrderEvent({
        eventName: "order_courier_selected",
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        courierRateID: context.courierRateID,
        vendorId: context.vendorId,
      });
    },
    [emitOrderEvent]
  );

  const trackConsigneeFilledStarted = useCallback(
    (context: IOrderContext) => {
      emitOrderEvent({
        eventName: "consignee_filled_started",
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        vendorId: context.vendorId,
      });
    },
    [emitOrderEvent]
  );

  const trackConsigneeFilled = useCallback(
    (context: IOrderContext) => {
      emitOrderEvent({
        eventName: "consignee_filled",
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        vendorId: context.vendorId,
      });
    },
    [emitOrderEvent]
  );

  const trackShipperFilledStarted = useCallback(
    (context: IOrderContext) => {
      emitOrderEvent({
        eventName: "shipper_filled_started",
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        vendorId: context.vendorId,
      });
    },
    [emitOrderEvent]
  );

  const trackShipperFilled = useCallback(
    (context: IOrderContext) => {
      emitOrderEvent({
        eventName: "shipper_filled",
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        vendorId: context.vendorId,
      });
    },
    [emitOrderEvent]
  );

  const trackOrderSubmitted = useCallback(
    (context: IOrderContext & { orderId?: string; courierRateID?: string }) => {
      emitOrderEvent({
        eventName: "order_submitted",
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        orderId: context.orderId,
        courierRateID: context.courierRateID,
        vendorId: context.vendorId,
      });
    },
    [emitOrderEvent]
  );

  const trackOrderSubmissionFailed = useCallback(
    (context: IOrderContext & { courierRateID?: string; errorCode?: string }) => {
      emitOrderEvent({
        eventName: "order_submission_failed",
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        courierRateID: context.courierRateID,
        errorCode: context.errorCode,
        vendorId: context.vendorId,
      });
    },
    [emitOrderEvent]
  );

  const trackPaymentStarted = useCallback(
    (context: IPaymentAnalyticsContext) => {
      const paymentProvider = resolveAnalyticsPaymentProvider(context.paymentProvider);
      const amountBucket = getAmountBucket(context.amount);

      setPendingPaymentContext({
        orderId: context.orderId,
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        paymentProvider,
        amountBucket,
      });

      emitOrderEvent({
        eventName: "payment_started",
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        orderId: context.orderId,
        paymentProvider,
        amountBucket,
        vendorId: context.vendorId,
      });
    },
    [emitOrderEvent]
  );

  const trackPaymentFailed = useCallback(
    (context: IPaymentAnalyticsContext & { errorCode?: string }) => {
      emitOrderEvent({
        eventName: "payment_failed",
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        orderId: context.orderId,
        paymentProvider: resolveAnalyticsPaymentProvider(context.paymentProvider),
        errorCode: context.errorCode,
        vendorId: context.vendorId,
      });
    },
    [emitOrderEvent]
  );

  const trackPendingPaymentSucceeded = useCallback(() => {
    const pendingPayment = consumePendingPaymentContext();
    if (!pendingPayment) return;

    emit({
      eventName: "payment_succeeded",
      sourceCountry: pendingPayment.sourceCountry,
      destinationCountry: pendingPayment.destinationCountry,
      orderId: pendingPayment.orderId,
      paymentProvider: pendingPayment.paymentProvider,
    });
  }, [emit]);

  const trackPendingPaymentFailed = useCallback(
    (errorCode?: string) => {
      const pendingPayment = consumePendingPaymentContext();
      if (!pendingPayment) return;

      emit({
        eventName: "payment_failed",
        sourceCountry: pendingPayment.sourceCountry,
        destinationCountry: pendingPayment.destinationCountry,
        orderId: pendingPayment.orderId,
        paymentProvider: pendingPayment.paymentProvider,
        errorCode,
      });
    },
    [emit]
  );

  const trackWalletLoadStarted = useCallback(
    (context: IWalletLoadAnalyticsContext) => {
      const paymentProvider = resolveAnalyticsPaymentProvider(context.paymentProvider);
      const amountBucket = getAmountBucket(context.amount);

      setPendingWalletLoadContext({
        paymentProvider,
        amountBucket,
      });

      emit({
        eventName: "wallet_load_clicked",
        paymentProvider,
        amountBucket,
      });
    },
    [emit]
  );

  const trackPendingWalletLoadCompleted = useCallback(() => {
    const pendingWalletLoad = consumePendingWalletLoadContext();
    if (!pendingWalletLoad) return;

    emit({
      eventName: "wallet_load_completed",
      paymentProvider: pendingWalletLoad.paymentProvider,
      amountBucket: pendingWalletLoad.amountBucket,
    });
  }, [emit]);

  const trackAuthLoginStarted = useCallback(
    (context: IAuthAnalyticsContext = {}) => {
      emit({
        eventName: "auth_login_started",
        authMethod: context.authMethod,
      });
    },
    [emit]
  );

  const trackAuthLoginSucceeded = useCallback(
    (context: IAuthAnalyticsContext = {}) => {
      emit({
        eventName: "auth_login_succeeded",
        authMethod: context.authMethod,
      });
    },
    [emit]
  );

  const trackAuthLoginFailed = useCallback(
    (context: IAuthAnalyticsContext = {}) => {
      emit({
        eventName: "auth_login_failed",
        authMethod: context.authMethod,
        errorCode: context.errorCode,
      });
    },
    [emit]
  );

  const trackKycStarted = useCallback(() => {
    emit({ eventName: "kyc_started" });
  }, [emit]);

  const trackKycSubmitted = useCallback(() => {
    emit({ eventName: "kyc_submitted" });
  }, [emit]);

  const trackKycStatusChanged = useCallback(
    (context: IKycStatusAnalyticsContext) => {
      emit({
        eventName: "kyc_status_changed",
        kycStatus: context.kycStatus,
      });
    },
    [emit]
  );

  return {
    trackPageView,
    trackCtaClicked,
    trackFormSubmitted,
    trackFormValidationFailed,
    trackAuthLoginStarted,
    trackAuthLoginSucceeded,
    trackAuthLoginFailed,
    trackOrderFlowStarted,
    trackOrderCourierSelected,
    trackConsigneeFilledStarted,
    trackConsigneeFilled,
    trackShipperFilledStarted,
    trackShipperFilled,
    trackOrderSubmitted,
    trackOrderSubmissionFailed,
    trackPaymentStarted,
    trackPaymentFailed,
    trackPendingPaymentSucceeded,
    trackPendingPaymentFailed,
    trackWalletLoadStarted,
    trackPendingWalletLoadCompleted,
    trackKycStarted,
    trackKycSubmitted,
    trackKycStatusChanged,
  };
}
