const CSRF_COOKIE_NAME = "hyre_csrf";

export const getCsrfToken = (): string => {
  if (typeof document === "undefined") return "";
  const cookies = document.cookie
    .split(";")
    .map((item) => item.trim())
    .filter((item) => item.startsWith(`${CSRF_COOKIE_NAME}=`));
  if (cookies.length === 0) return "";
  // Prefer the last visible cookie value to reduce stale-token collisions.
  const cookie = cookies[cookies.length - 1];
  return decodeURIComponent(cookie.split("=").slice(1).join("="));
};

export const hasSessionHint = (): boolean => {
  return getCsrfToken().length > 0;
};
