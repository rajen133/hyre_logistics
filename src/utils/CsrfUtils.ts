const CSRF_COOKIE_NAME = "hyre_csrf";

export const getCsrfToken = (): string => {
  if (typeof document === "undefined") return "";
  const cookie = document.cookie
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${CSRF_COOKIE_NAME}=`));
  if (!cookie) return "";
  return decodeURIComponent(cookie.split("=").slice(1).join("="));
};

export const hasSessionHint = (): boolean => {
  return getCsrfToken().length > 0;
};
