import { getAuthCookieNames } from "./domainAuth";

const LEGACY_CSRF_COOKIE_NAME = "hyre_csrf";

const getCookieValue = (cookieName: string): string => {
  if (typeof document === "undefined") return "";
  const cookies = document.cookie
    .split(";")
    .map((item) => item.trim())
    .filter((item) => item.startsWith(`${cookieName}=`));
  if (cookies.length === 0) return "";
  const cookie = cookies[cookies.length - 1];
  return decodeURIComponent(cookie.split("=").slice(1).join("="));
};

export const getCsrfToken = (): string => {
  const currentSurfaceCookie = getAuthCookieNames().csrf;
  return getCookieValue(currentSurfaceCookie) || getCookieValue(LEGACY_CSRF_COOKIE_NAME);
};

export const hasSessionHint = (): boolean => {
  return getCsrfToken().length > 0;
};
