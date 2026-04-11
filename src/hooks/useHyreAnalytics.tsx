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

interface IOrderAnalyticsContext {
  sourceCountry?: CountryType;
  destinationCountry?: CountryType;
  vendorId?: string;
}

interface IPaymentAnalyticsContext extends IOrderAnalyticsContext {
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

export function useHyreAnalytics() {
  const { buildBaseContext, track } = useAnalytics();

  const trackPageView = useCallback(() => {
    track({
      eventName: "page_view",
      ...buildBaseContext(),
    });
  }, [buildBaseContext, track]);

  const trackOrderFlowStarted = useCallback(
    (context: IOrderAnalyticsContext) => {
      track({
        eventName: "order_flow_started",
        ...buildBaseContext({
          vendorId: context.vendorId,
        }),
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
      });
    },
    [buildBaseContext, track]
  );

  const trackOrderCourierSelected = useCallback(
    (
      context: IOrderAnalyticsContext & {
        courierRateID?: string;
      }
    ) => {
      track({
        eventName: "order_courier_selected",
        ...buildBaseContext({
          vendorId: context.vendorId,
        }),
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        courierRateID: context.courierRateID,
      });
    },
    [buildBaseContext, track]
  );

  const trackConsigneeFilled = useCallback(
    (context: IOrderAnalyticsContext) => {
      track({
        eventName: "consignee_filled",
        ...buildBaseContext(),
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
      });
    },
    [buildBaseContext, track]
  );

  const trackConsigneeFilledStarted = useCallback(
    (context: IOrderAnalyticsContext) => {
      track({
        eventName: "consignee_filled_started",
        ...buildBaseContext(),
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
      });
    },
    [buildBaseContext, track]
  );

  const trackShipperFilledStarted = useCallback(
    (context: IOrderAnalyticsContext) => {
      track({
        eventName: "shipper_filled_started",
        ...buildBaseContext(),
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
      });
    },
    [buildBaseContext, track]
  );

  const trackShipperFilled = useCallback(
    (context: IOrderAnalyticsContext) => {
      track({
        eventName: "shipper_filled",
        ...buildBaseContext(),
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
      });
    },
    [buildBaseContext, track]
  );

  const trackOrderSubmitted = useCallback(
    (
      context: IOrderAnalyticsContext & {
        orderId?: string;
        courierRateID?: string;
      }
    ) => {
      track({
        eventName: "order_submitted",
        ...buildBaseContext({
          vendorId: context.vendorId,
        }),
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        orderId: context.orderId,
        courierRateID: context.courierRateID,
      });
    },
    [buildBaseContext, track]
  );

  const trackOrderSubmissionFailed = useCallback(
    (
      context: IOrderAnalyticsContext & {
        courierRateID?: string;
        errorCode?: string;
      }
    ) => {
      track({
        eventName: "order_submission_failed",
        ...buildBaseContext({
          vendorId: context.vendorId,
        }),
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        courierRateID: context.courierRateID,
        errorCode: context.errorCode,
      });
    },
    [buildBaseContext, track]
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

      track({
        eventName: "payment_started",
        ...buildBaseContext({
          vendorId: context.vendorId,
        }),
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        orderId: context.orderId,
        paymentProvider,
        amountBucket,
      });
    },
    [buildBaseContext, track]
  );

  const trackPaymentFailed = useCallback(
    (
      context: IPaymentAnalyticsContext & {
        errorCode?: string;
      }
    ) => {
      track({
        eventName: "payment_failed",
        ...buildBaseContext({
          vendorId: context.vendorId,
        }),
        sourceCountry: context.sourceCountry,
        destinationCountry: context.destinationCountry,
        orderId: context.orderId,
        paymentProvider: resolveAnalyticsPaymentProvider(context.paymentProvider),
        errorCode: context.errorCode,
      });
    },
    [buildBaseContext, track]
  );

  const trackPendingPaymentSucceeded = useCallback(() => {
    const pendingPayment = consumePendingPaymentContext();
    if (!pendingPayment) return;

    track({
      eventName: "payment_succeeded",
      ...buildBaseContext(),
      sourceCountry: pendingPayment.sourceCountry,
      destinationCountry: pendingPayment.destinationCountry,
      orderId: pendingPayment.orderId,
      paymentProvider: pendingPayment.paymentProvider,
    });
  }, [buildBaseContext, track]);

  const trackWalletLoadStarted = useCallback(
    (context: IWalletLoadAnalyticsContext) => {
      const paymentProvider = resolveAnalyticsPaymentProvider(context.paymentProvider);
      const amountBucket = getAmountBucket(context.amount);

      setPendingWalletLoadContext({
        paymentProvider,
        amountBucket,
      });

      track({
        eventName: "wallet_load_clicked",
        ...buildBaseContext(),
        paymentProvider,
        amountBucket,
      });
    },
    [buildBaseContext, track]
  );

  const trackPendingPaymentFailed = useCallback(
    (errorCode?: string) => {
      const pendingPayment = consumePendingPaymentContext();
      if (!pendingPayment) return;

      track({
        eventName: "payment_failed",
        ...buildBaseContext(),
        sourceCountry: pendingPayment.sourceCountry,
        destinationCountry: pendingPayment.destinationCountry,
        orderId: pendingPayment.orderId,
        paymentProvider: pendingPayment.paymentProvider,
        errorCode,
      });
    },
    [buildBaseContext, track]
  );

  const trackPendingWalletLoadCompleted = useCallback(() => {
    const pendingWalletLoad = consumePendingWalletLoadContext();
    if (!pendingWalletLoad) return;

    track({
      eventName: "wallet_load_completed",
      ...buildBaseContext(),
      paymentProvider: pendingWalletLoad.paymentProvider,
      amountBucket: pendingWalletLoad.amountBucket,
    });
  }, [buildBaseContext, track]);

  const trackAuthLoginStarted = useCallback(
    (context: IAuthAnalyticsContext = {}) => {
      track({
        eventName: "auth_login_started",
        ...buildBaseContext(),
        authMethod: context.authMethod,
      });
    },
    [buildBaseContext, track]
  );

  const trackAuthLoginSucceeded = useCallback(
    (context: IAuthAnalyticsContext = {}) => {
      track({
        eventName: "auth_login_succeeded",
        ...buildBaseContext(),
        authMethod: context.authMethod,
      });
    },
    [buildBaseContext, track]
  );

  const trackAuthLoginFailed = useCallback(
    (context: IAuthAnalyticsContext = {}) => {
      track({
        eventName: "auth_login_failed",
        ...buildBaseContext(),
        authMethod: context.authMethod,
        errorCode: context.errorCode,
      });
    },
    [buildBaseContext, track]
  );

  const trackKycStarted = useCallback(() => {
    track({
      eventName: "kyc_started",
      ...buildBaseContext(),
    });
  }, [buildBaseContext, track]);

  const trackKycSubmitted = useCallback(() => {
    track({
      eventName: "kyc_submitted",
      ...buildBaseContext(),
    });
  }, [buildBaseContext, track]);

  const trackKycStatusChanged = useCallback(
    (context: IKycStatusAnalyticsContext) => {
      track({
        eventName: "kyc_status_changed",
        ...buildBaseContext(),
        kycStatus: context.kycStatus,
      });
    },
    [buildBaseContext, track]
  );

  return {
    trackPageView,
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
