export const BASE_URL = import.meta.env.VITE_API_URL as string;
export const VITE_TRACKING_URL = import.meta.env.VITE_TRACKING_URL as string;
export const APP_DOMAIN = (import.meta.env.VITE_APP_DOMAIN as string) || "hyre.com.np";
export const APP_DOMAIN_SUFFIX = `.${APP_DOMAIN}`;
export const VITE_GA4_MEASUREMENT_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID as string;
export const VITE_GA4_ENABLE_LOCAL =
  (import.meta.env.VITE_GA4_ENABLE_LOCAL as string | undefined) || "false";
