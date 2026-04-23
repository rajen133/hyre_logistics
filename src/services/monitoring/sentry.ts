import * as Sentry from "@sentry/react";
import { AxiosError } from "axios";
import { IUser } from "interfaces";
import { AnalyticsEnvironment } from "services/analytics/eventCatalog";
import {
  extractAnalyticsUserContext,
  getAnalyticsRouteTitle,
  sanitizeAnalyticsRoutePath,
} from "services/analytics/context";

const sentryDsn = import.meta.env.VITE_SENTRY_DSN as string | undefined;
const sentryRelease = import.meta.env.VITE_SENTRY_RELEASE as string | undefined;
const enableLocalMonitoring =
  "true" ===
  String(import.meta.env.VITE_SENTRY_ENABLE_LOCAL ?? "")
    .trim()
    .toLowerCase();

const BENIGN_ERROR_MESSAGES = [
  "ResizeObserver loop limit exceeded",
  "ResizeObserver loop completed with undelivered notifications.",
  "Non-Error promise rejection captured",
] as const;

type FrontendErrorContext = {
  area?: string;
  routePath?: string;
  requestUrl?: string;
  method?: string;
  statusCode?: number;
  errorCode?: string;
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function isSentryEnabled(): boolean {
  if (!sentryDsn) return false;
  if (import.meta.env.DEV && !enableLocalMonitoring) return false;
  return true;
}

function shouldIgnoreErrorMessage(message: string): boolean {
  return BENIGN_ERROR_MESSAGES.some((value) => value === message.trim());
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "";
}

function isCanceledAxiosError(error: unknown): boolean {
  return error instanceof AxiosError && error.code === AxiosError.ERR_CANCELED;
}

function shouldCaptureApiError(error: AxiosError): boolean {
  if (error.code === AxiosError.ERR_CANCELED) return false;
  if (!error.response) return true;
  return error.response.status >= 500;
}

export function initializeSentry(environment: AnalyticsEnvironment): void {
  if (!isSentryEnabled()) return;

  Sentry.init({
    dsn: sentryDsn,
    environment,
    release: sentryRelease,
    beforeSend(event, hint) {
      const originalException = hint.originalException;
      if (isCanceledAxiosError(originalException)) {
        return null;
      }

      const message =
        event.message ||
        getErrorMessage(originalException) ||
        event.exception?.values?.[0]?.value ||
        "";

      if (message && shouldIgnoreErrorMessage(message)) {
        return null;
      }

      return event;
    },
  });
}

export function syncSentryUserContext(userDetails?: Partial<IUser> | null): void {
  if (!isSentryEnabled()) return;

  const context = extractAnalyticsUserContext(userDetails);
  if (!context.userId) {
    Sentry.setUser(null);
    Sentry.setTag("user_type", "");
    Sentry.setTag("vendor_id", "");
    return;
  }

  Sentry.setUser({ id: context.userId });
  Sentry.setTag("user_type", context.userType || "");
  Sentry.setTag("vendor_id", context.vendorId || "");
}

export function syncSentryRouteContext(pathname?: string): void {
  if (!isSentryEnabled() || !isBrowser()) return;

  const routePath = sanitizeAnalyticsRoutePath(pathname || window.location.pathname);
  const routeTitle = getAnalyticsRouteTitle();

  Sentry.setTag("route_path", routePath);
  Sentry.setContext("route", {
    path: routePath,
    title: routeTitle,
  });
}

export function captureFrontendException(error: unknown, context: FrontendErrorContext = {}): void {
  if (!isSentryEnabled()) return;

  const message = getErrorMessage(error);
  if (message && shouldIgnoreErrorMessage(message)) return;
  if (isCanceledAxiosError(error)) return;

  Sentry.withScope((scope) => {
    scope.setLevel("error");
    scope.setTag("surface", "frontend");
    if (context.area) scope.setTag("area", context.area);
    if (context.routePath)
      scope.setTag("route_path", sanitizeAnalyticsRoutePath(context.routePath));
    if (context.requestUrl) scope.setTag("request_url", context.requestUrl);
    if (context.method) scope.setTag("http_method", context.method.toUpperCase());
    if (context.statusCode !== undefined) scope.setTag("status_code", `${context.statusCode}`);
    if (context.errorCode) scope.setTag("error_code", context.errorCode);
    scope.setContext("frontend_context", {
      ...context,
      routePath: context.routePath ? sanitizeAnalyticsRoutePath(context.routePath) : undefined,
    });
    Sentry.captureException(
      error instanceof Error ? error : new Error(message || "Unknown frontend error")
    );
  });
}

export function captureApiException(error: AxiosError): void {
  if (!isSentryEnabled() || !shouldCaptureApiError(error)) return;

  const requestUrl = String(error.config?.url || "");
  const method = error.config?.method;
  const statusCode = error.response?.status;
  const data = error.response?.data;
  const responseMessage =
    data && typeof data === "object" && "message" in data && typeof data.message === "string"
      ? data.message
      : undefined;

  captureFrontendException(error, {
    area: "api",
    requestUrl,
    method,
    statusCode,
    errorCode: error.code,
    routePath: isBrowser() ? window.location.pathname : undefined,
  });

  if (responseMessage) {
    Sentry.addBreadcrumb({
      category: "api.response",
      level: "error",
      message: responseMessage,
      data: {
        requestUrl,
        method,
        statusCode,
      },
    });
  }
}

export { Sentry };
