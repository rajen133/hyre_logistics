const ANALYTICS_CONSENT_KEY = "hyre.analytics.consent";
const requireConsent =
  String(import.meta.env.VITE_ANALYTICS_REQUIRE_CONSENT ?? "")
    .trim()
    .toLowerCase() === "true";
const defaultConsentGranted =
  String(import.meta.env.VITE_ANALYTICS_DEFAULT_CONSENT_GRANTED ?? "")
    .trim()
    .toLowerCase() === "true";

export type AnalyticsConsentState = "granted" | "denied" | "unknown";

function isBrowser() {
  return typeof window !== "undefined";
}

export function isAnalyticsConsentRequired() {
  return requireConsent;
}

export function getAnalyticsConsentState(): AnalyticsConsentState {
  if (!requireConsent) {
    return "granted";
  }

  if (!isBrowser()) {
    return defaultConsentGranted ? "granted" : "unknown";
  }

  const storedValue = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
  if (storedValue === "granted" || storedValue === "denied") {
    return storedValue;
  }

  return defaultConsentGranted ? "granted" : "unknown";
}

export function hasAnalyticsConsent() {
  return getAnalyticsConsentState() === "granted";
}

export function setAnalyticsConsent(state: Exclude<AnalyticsConsentState, "unknown">) {
  if (!isBrowser()) return;
  window.localStorage.setItem(ANALYTICS_CONSENT_KEY, state);
}
