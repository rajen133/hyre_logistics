import {
  HyreAnalyticsEvent,
  IAnalyticsBaseContext,
  AnalyticsEnvironment,
  AnalyticsPaymentProvider,
} from "./events";
import { CountryType } from "interfaces";
import { initializeGA4, setAnalyticsUser, resetAnalyticsUser, trackEvent } from "./ga4";

const BACKEND_ENDPOINT = import.meta.env.VITE_ANALYTICS_BACKEND_ENDPOINT as string | undefined;
const PENDING_PAYMENT_KEY = "hyre.analytics.pendingPayment";
const PENDING_WALLET_LOAD_KEY = "hyre.analytics.pendingWalletLoad";

type AnalyticsTransport = {
  isEnabled: () => boolean;
  track: (event: HyreAnalyticsEvent) => void;
};

type PendingPaymentContext = {
  orderId?: string;
  sourceCountry?: CountryType;
  destinationCountry?: CountryType;
  paymentProvider?: AnalyticsPaymentProvider;
  amountBucket?: "small" | "medium" | "large";
};

type PendingWalletLoadContext = {
  paymentProvider?: AnalyticsPaymentProvider;
  amountBucket?: "small" | "medium" | "large";
};

function sanitizeEventParams(event: HyreAnalyticsEvent) {
  return Object.fromEntries(
    Object.entries(event).filter(
      ([, value]) => value !== undefined && value !== null && value !== ""
    )
  );
}

function mapGA4Payload(event: HyreAnalyticsEvent) {
  if (event.eventName !== "page_view") {
    return sanitizeEventParams(event);
  }

  return {
    ...sanitizeEventParams(event),
    page_path: event.routePath,
    page_title: event.routeTitle,
    page_location: typeof window !== "undefined" ? window.location.href : undefined,
  };
}

const ga4Transport: AnalyticsTransport = {
  isEnabled: () => {
    initializeGA4();
    return true;
  },
  track: (event) => {
    trackEvent(event.eventName, mapGA4Payload(event));
  },
};

const backendTransport: AnalyticsTransport = {
  isEnabled: () => Boolean(BACKEND_ENDPOINT),
  track: (event) => {
    if (!BACKEND_ENDPOINT || typeof window === "undefined") return;

    const body = JSON.stringify(event);
    if (navigator.sendBeacon) {
      navigator.sendBeacon(BACKEND_ENDPOINT, new Blob([body], { type: "application/json" }));
      return;
    }

    void fetch(BACKEND_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body,
      keepalive: true,
    });
  },
};

const transports: AnalyticsTransport[] = [ga4Transport, backendTransport];

export function trackHyreAnalyticsEvent(event: HyreAnalyticsEvent) {
  transports.forEach((transport) => {
    if (transport.isEnabled()) {
      transport.track(event);
    }
  });
}

export function syncAnalyticsUserContext(
  context?: Pick<IAnalyticsBaseContext, "userId" | "userType" | "vendorId">
) {
  if (!context?.userId) {
    resetAnalyticsUser();
    return;
  }

  setAnalyticsUser(context.userId, {
    user_type: context.userType,
    vendor_id: context.vendorId,
  });
}

export function resolveAnalyticsEnvironment(): AnalyticsEnvironment {
  const configuredEnvironment = String(import.meta.env.VITE_APP_ENV ?? "")
    .trim()
    .toLowerCase();

  if (
    configuredEnvironment === "local" ||
    configuredEnvironment === "staging" ||
    configuredEnvironment === "production"
  ) {
    return configuredEnvironment;
  }

  if (import.meta.env.DEV) {
    return "local";
  }

  if (typeof window !== "undefined") {
    const host = window.location.hostname.toLowerCase();
    if (host.includes("staging") || host.includes("stage")) {
      return "staging";
    }
  }

  return "production";
}

function setPendingSessionValue<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(key, JSON.stringify(value));
}

function consumePendingSessionValue<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(key);
  if (!raw) return null;
  sessionStorage.removeItem(key);
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function setPendingPaymentContext(value: PendingPaymentContext) {
  setPendingSessionValue(PENDING_PAYMENT_KEY, value);
}

export function consumePendingPaymentContext() {
  return consumePendingSessionValue<PendingPaymentContext>(PENDING_PAYMENT_KEY);
}

export function setPendingWalletLoadContext(value: PendingWalletLoadContext) {
  setPendingSessionValue(PENDING_WALLET_LOAD_KEY, value);
}

export function consumePendingWalletLoadContext() {
  return consumePendingSessionValue<PendingWalletLoadContext>(PENDING_WALLET_LOAD_KEY);
}

export function getAmountBucket(amount?: number | string | null) {
  const numericAmount = typeof amount === "string" ? Number(amount) : amount;

  if (!numericAmount || Number.isNaN(numericAmount)) return undefined;
  if (numericAmount < 1000) return "small";
  if (numericAmount < 10000) return "medium";
  return "large";
}

export function resolveAnalyticsPaymentProvider(
  value?: string | null
): AnalyticsPaymentProvider | undefined {
  const normalized = String(value ?? "")
    .trim()
    .toLowerCase();

  switch (normalized) {
    case "khalti":
      return "khalti";
    case "connectips":
      return "connectips";
    case "esewa":
      return "esewa";
    default:
      return undefined;
  }
}
