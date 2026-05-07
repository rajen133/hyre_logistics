import {
  HyreAnalyticsEvent,
  IAnalyticsBaseContext,
  AnalyticsEnvironment,
  AnalyticsPaymentProvider,
} from "./eventCatalog";
import { CountryType } from "interfaces";
import { hasAnalyticsConsent } from "./privacy";
import { getAnalyticsRouteTitle, sanitizeAnalyticsRoutePath } from "./context";
import { initializeGA4, setAnalyticsUser, resetAnalyticsUser, trackEvent } from "./ga4";

const BACKEND_ENDPOINT = import.meta.env.VITE_ANALYTICS_BACKEND_ENDPOINT as string | undefined;
const PENDING_PAYMENT_KEY = "hyre.analytics.pendingPayment";
const PENDING_WALLET_LOAD_KEY = "hyre.analytics.pendingWalletLoad";
const DEV_ANALYTICS_DEBUG = import.meta.env.DEV;

const BASE_EVENT_KEYS = [
  "eventName",
  "environment",
  "routePath",
  "routeTitle",
  "userId",
  "vendorId",
  "userType",
] as const;

const SENSITIVE_KEY_PATTERNS = [
  /email/i,
  /phone/i,
  /name/i,
  /address/i,
  /token/i,
  /password/i,
  /otp/i,
  /document/i,
  /remarks/i,
] as const;

const SAFE_ANALYTICS_NAME_KEYS = new Set(["eventName", "ctaName", "formName"]);

const PII_VALUE_PATTERNS = [
  /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i,
  /(?:\+?\d[\d\s().-]{7,}\d)/,
] as const;

const EVENT_ALLOWED_KEYS: Record<HyreAnalyticsEvent["eventName"], readonly string[]> = {
  page_view: [...BASE_EVENT_KEYS],
  auth_login_started: [...BASE_EVENT_KEYS, "authMethod"],
  auth_login_succeeded: [...BASE_EVENT_KEYS, "authMethod"],
  auth_login_failed: [...BASE_EVENT_KEYS, "authMethod", "errorCode"],
  auth_logout: [...BASE_EVENT_KEYS],
  order_flow_started: [...BASE_EVENT_KEYS, "sourceCountry", "destinationCountry"],
  order_courier_selected: [
    ...BASE_EVENT_KEYS,
    "sourceCountry",
    "destinationCountry",
    "courierRateID",
  ],
  consignee_filled_started: [...BASE_EVENT_KEYS, "sourceCountry", "destinationCountry"],
  consignee_filled: [...BASE_EVENT_KEYS, "sourceCountry", "destinationCountry"],
  shipper_filled_started: [...BASE_EVENT_KEYS, "sourceCountry", "destinationCountry"],
  shipper_filled: [...BASE_EVENT_KEYS, "sourceCountry", "destinationCountry"],
  order_submitted: [
    ...BASE_EVENT_KEYS,
    "sourceCountry",
    "destinationCountry",
    "orderId",
    "courierRateID",
  ],
  order_submission_failed: [
    ...BASE_EVENT_KEYS,
    "sourceCountry",
    "destinationCountry",
    "courierRateID",
    "errorCode",
  ],
  payment_started: [
    ...BASE_EVENT_KEYS,
    "sourceCountry",
    "destinationCountry",
    "orderId",
    "paymentProvider",
    "amountBucket",
  ],
  payment_succeeded: [
    ...BASE_EVENT_KEYS,
    "sourceCountry",
    "destinationCountry",
    "orderId",
    "paymentProvider",
  ],
  payment_failed: [
    ...BASE_EVENT_KEYS,
    "sourceCountry",
    "destinationCountry",
    "orderId",
    "paymentProvider",
    "errorCode",
  ],
  wallet_load_clicked: [...BASE_EVENT_KEYS, "paymentProvider", "amountBucket"],
  wallet_load_completed: [...BASE_EVENT_KEYS, "paymentProvider", "amountBucket"],
  kyc_started: [...BASE_EVENT_KEYS],
  kyc_submitted: [...BASE_EVENT_KEYS],
  kyc_status_changed: [...BASE_EVENT_KEYS, "kycStatus"],
  cta_clicked: [...BASE_EVENT_KEYS, "ctaName", "ctaLocation"],
  form_submitted: [...BASE_EVENT_KEYS, "formName"],
  form_validation_failed: [...BASE_EVENT_KEYS, "formName", "fieldCount"],
};

type AnalyticsTransport = {
  isEnabled: () => boolean;
  track: (event: Record<string, string | number | boolean>) => void;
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

function isSensitiveKey(key: string) {
  if (SAFE_ANALYTICS_NAME_KEYS.has(key)) {
    return false;
  }

  return SENSITIVE_KEY_PATTERNS.some((pattern) => pattern.test(key));
}

function containsLikelyPII(value: string) {
  return PII_VALUE_PATTERNS.some((pattern) => pattern.test(value));
}

function sanitizeRoutePath(routePath?: string) {
  return routePath ? sanitizeAnalyticsRoutePath(routePath) : routePath;
}

function sanitizePageLocation() {
  if (typeof window === "undefined") return undefined;
  return `${window.location.origin}${window.location.pathname}`;
}

function sanitizeStringValue(key: string, value: string) {
  if (key === "routePath") {
    return sanitizeRoutePath(value);
  }

  if (key === "routeTitle") {
    return getAnalyticsRouteTitle() || value.trim().slice(0, 120);
  }

  return containsLikelyPII(value) ? undefined : value.trim();
}

function warnAnalyticsGuardrail(message: string, details: Record<string, unknown>) {
  if (!DEV_ANALYTICS_DEBUG) return;
  // console.warn(`[analytics-guardrail] ${message}`, details);
}

function sanitizeEventParams(event: HyreAnalyticsEvent) {
  const allowedKeys = new Set(EVENT_ALLOWED_KEYS[event.eventName]);
  const sanitizedEntries: Array<[string, string | number | boolean]> = [];

  for (const [key, rawValue] of Object.entries(event)) {
    if (!allowedKeys.has(key)) {
      warnAnalyticsGuardrail("Dropped unknown analytics field", {
        eventName: event.eventName,
        key,
      });
      continue;
    }

    if (isSensitiveKey(key)) {
      warnAnalyticsGuardrail("Dropped sensitive analytics field", {
        eventName: event.eventName,
        key,
      });
      continue;
    }

    if (rawValue === undefined || rawValue === null || rawValue === "") {
      continue;
    }

    if (typeof rawValue === "string") {
      const sanitizedValue = sanitizeStringValue(key, rawValue);
      if (!sanitizedValue) {
        warnAnalyticsGuardrail("Dropped analytics value that looks like PII", {
          eventName: event.eventName,
          key,
        });
        continue;
      }

      sanitizedEntries.push([key, sanitizedValue]);
      continue;
    }

    if (typeof rawValue === "number" || typeof rawValue === "boolean") {
      sanitizedEntries.push([key, rawValue]);
      continue;
    }
  }

  return Object.fromEntries(sanitizedEntries);
}

function mapGA4Payload(event: HyreAnalyticsEvent) {
  if (event.eventName !== "page_view") {
    return sanitizeEventParams(event);
  }

  return {
    ...sanitizeEventParams(event),
    page_path: sanitizeRoutePath(event.routePath),
    page_title:
      typeof event.routeTitle === "string"
        ? sanitizeStringValue("routeTitle", event.routeTitle)
        : undefined,
    page_location: sanitizePageLocation(),
  };
}

function sanitizeAnalyticsEvent(event: HyreAnalyticsEvent) {
  return sanitizeEventParams(event);
}

const ga4Transport: AnalyticsTransport = {
  isEnabled: () => {
    initializeGA4();
    return true;
  },
  track: (event) => {
    trackEvent(String(event.eventName), event);
  },
};

const backendTransport: AnalyticsTransport = {
  isEnabled: () => Boolean(BACKEND_ENDPOINT),
  track: (event) => {
    if (!BACKEND_ENDPOINT || typeof window === "undefined" || !hasAnalyticsConsent()) return;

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
  const sanitizedEvent = sanitizeAnalyticsEvent(event);
  const ga4Payload = mapGA4Payload(event);

  transports.forEach((transport) => {
    if (transport.isEnabled()) {
      transport.track(transport === ga4Transport ? ga4Payload : sanitizedEvent);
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
