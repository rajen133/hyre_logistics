import { hasAnalyticsConsent } from "./privacy";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

type GAEventParams = Record<string, string | number | boolean | null | undefined>;

const GA4_SCRIPT_ID = "hyre-ga4-script";
const GA4_INIT_SCRIPT_ID = "hyre-ga4-init-script";

const measurementId = import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined;
const enableLocalTracking =
  "true" ===
  String(import.meta.env.VITE_GA4_ENABLE_LOCAL ?? "")
    .trim()
    .toLowerCase();

const isBrowser = typeof window !== "undefined" && typeof document !== "undefined";
const isLocalEnvironment = import.meta.env.DEV;
const isEnabled =
  Boolean(measurementId) && (!isLocalEnvironment || (isLocalEnvironment && enableLocalTracking));

let hasInitialized = false;

function ensureDataLayer() {
  if (!isBrowser) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag(...args: unknown[]) {
      window.dataLayer.push(args);
    };
}

function appendScript(id: string, src?: string, inlineScript?: string) {
  if (!isBrowser || document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.async = true;

  if (src) {
    script.src = src;
  }

  if (inlineScript) {
    script.text = inlineScript;
  }

  document.head.appendChild(script);
}

export function initializeGA4() {
  if (!isEnabled || !measurementId || hasInitialized || !hasAnalyticsConsent()) return false;

  ensureDataLayer();

  appendScript(GA4_SCRIPT_ID, `https://www.googletagmanager.com/gtag/js?id=${measurementId}`);
  appendScript(
    GA4_INIT_SCRIPT_ID,
    undefined,
    `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      window.gtag = window.gtag || gtag;
      gtag('js', new Date());
      gtag('config', '${measurementId}', {
        send_page_view: false
      });
    `
  );

  hasInitialized = true;
  return true;
}

export function isGA4Enabled() {
  return isEnabled && hasAnalyticsConsent();
}

export function trackPageView(path: string, title?: string) {
  if (!isEnabled || !measurementId || !window.gtag || !hasAnalyticsConsent()) return;

  window.gtag("event", "page_view", {
    page_path: path,
    page_title: title,
    page_location: window.location.href,
  });
}

export function trackEvent(eventName: string, params: GAEventParams = {}) {
  if (!isEnabled || !window.gtag || !hasAnalyticsConsent()) return;
  window.gtag("event", eventName, params);
}

export function setAnalyticsUser(userId?: string | null, properties: GAEventParams = {}) {
  if (!isEnabled || !measurementId || !window.gtag || !hasAnalyticsConsent()) return;

  if (userId) {
    window.gtag("config", measurementId, {
      user_id: userId,
    });
  }

  if (Object.keys(properties).length > 0) {
    window.gtag("set", "user_properties", properties);
  }
}

export function resetAnalyticsUser() {
  if (!isEnabled || !measurementId || !window.gtag) return;

  window.gtag("config", measurementId, {
    user_id: undefined,
  });
  window.gtag("set", "user_properties", {});
}
