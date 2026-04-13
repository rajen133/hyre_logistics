import type {
  AuthModeResolution,
  DomainHostContext,
  DomainLoginMode,
  SupportedAuthUserType,
  VendorDomainLookupResponse,
  VendorDomainSession,
} from "interfaces";

export type {
  AuthModeResolution,
  DomainHostContext,
  DomainLoginMode,
  SupportedAuthUserType,
  VendorDomainLookupResponse,
  VendorDomainSession,
} from "interfaces";

const VENDOR_SESSION_KEY = "vendor_domain_session";
const ACCESS_COOKIE_NAME = "hyre_at";
const REFRESH_COOKIE_NAME = "hyre_rt";
const CSRF_COOKIE_NAME = "hyre_csrf";
const VENDOR_SLUG_REGEX = /^[a-z][a-z0-9-]{2,9}$/;
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);
// TODO(auth): remove this temporary override once app/admin/vendor auth surfaces are separated again.
const TEMP_SHARED_APP_LOGIN_HOSTS = new Set(["app.hyre.com.np"]);
const VENDOR_AUTH_USER_TYPE: SupportedAuthUserType = "vendor:international_cargo";

const MODE_DEFAULT_USER_TYPE: Partial<Record<DomainLoginMode, SupportedAuthUserType>> = {
  admin: "hyre",
  app: "user",
  vendor: VENDOR_AUTH_USER_TYPE,
};

const MODE_LOCKED_USER_TYPE: Partial<Record<DomainLoginMode, SupportedAuthUserType>> = {
  admin: "hyre",
  app: "user",
};

const DOMAIN_USER_TYPE_ERRORS: Partial<Record<DomainLoginMode, string>> = {
  admin: "Admin login is only allowed on admin domain.",
  app: "Admin login is not allowed on app domain.",
  vendor: "Only vendor login is allowed on vendor domains.",
};

const isBrowser = (): boolean => typeof window !== "undefined";

const getRuntimeHostname = (hostname?: string): string =>
  (hostname || (isBrowser() ? window.location.hostname : "")).toLowerCase();

const isTemporarySharedAppLoginHost = (hostname?: string): boolean => {
  const host = getRuntimeHostname(hostname);
  return TEMP_SHARED_APP_LOGIN_HOSTS.has(host);
};

const isAllowedOnTemporarySharedAppHost = (userType: unknown): boolean =>
  userType === "user" || isVendorUserType(userType);

const getSessionValue = (key: string): string | null => {
  if (!isBrowser()) return null;
  return sessionStorage.getItem(key);
};

const setSessionValue = (key: string, value: string): void => {
  if (!isBrowser()) return;
  sessionStorage.setItem(key, value);
};

const removeSessionValue = (key: string): void => {
  if (!isBrowser()) return;
  sessionStorage.removeItem(key);
};

const normalizeMode = (value?: string): DomainLoginMode | undefined => {
  const mode = (value || "").trim().toLowerCase();
  if (!mode || mode === "auto") return undefined;
  if (mode === "admin" || mode === "app" || mode === "vendor" || mode === "unknown") return mode;
  return undefined;
};

const normalizeVendorSlug = (value?: string): string | undefined => {
  const slug = (value || "").trim().toLowerCase();
  if (!slug) return undefined;
  return VENDOR_SLUG_REGEX.test(slug) ? slug : undefined;
};

const getAuthSurfaceNamespace = (context: DomainHostContext): string => {
  if (context.mode === "vendor" && context.slug) {
    return `vendor_${context.slug}`;
  }
  return context.mode;
};

const normalizeQueryUserType = (value?: string | null): SupportedAuthUserType | undefined => {
  const normalized = (value || "").trim().toLowerCase();
  if (normalized === "hyre") return "hyre";
  if (normalized === "user") return "user";
  if (normalized === VENDOR_AUTH_USER_TYPE) return VENDOR_AUTH_USER_TYPE;
  return undefined;
};

const extractWorkspaceId = (payload: {
  workspace?: string | { _id?: string };
  workspaceID?: string;
  workspaceId?: string;
}): string | undefined => {
  if (typeof payload.workspace === "string") return payload.workspace;
  if (payload.workspace && typeof payload.workspace === "object") return payload.workspace._id;
  return payload.workspaceID || payload.workspaceId;
};

export const getDomainHostContext = (hostname?: string): DomainHostContext => {
  return getCurrentDashboardType(hostname);
};

export const getCurrentDashboardType = (hostname?: string): DomainHostContext => {
  const forcedMode = normalizeMode(import.meta.env.VITE_AUTH_MODE as string | undefined);
  const forcedSlug = normalizeVendorSlug(import.meta.env.VITE_AUTH_VENDOR_SLUG as string);

  if (forcedMode) {
    return forcedMode === "vendor" ? { mode: "vendor", slug: forcedSlug } : { mode: forcedMode };
  }

  const host = getRuntimeHostname(hostname);
  if (!host) return { mode: "unknown" };
  if (LOCAL_HOSTS.has(host)) {
    // Local development default: allow role selection without host switching.
    return { mode: "unknown" };
  }
  const labels = host.split(".");
  if (labels.length < 3) {
    return { mode: "app" };
  }
  const subdomain = labels[0];
  if (subdomain === "admin") return { mode: "admin" };
  if (subdomain === "app") return { mode: "app" };
  if (VENDOR_SLUG_REGEX.test(subdomain)) {
    return { mode: "vendor", slug: subdomain };
  }
  return { mode: "unknown" };
};

export const resolveAuthMode = (input?: {
  hostname?: string;
  queryUserType?: string | null;
}): AuthModeResolution => {
  const context = getDomainHostContext(input?.hostname);
  const queryUserType = normalizeQueryUserType(input?.queryUserType);
  const allowAllRolesOnAppHost =
    context.mode === "app" && isTemporarySharedAppLoginHost(input?.hostname);
  const forcedMode = normalizeMode(import.meta.env.VITE_AUTH_MODE as string | undefined);
  const defaultUserType = allowAllRolesOnAppHost ? undefined : MODE_DEFAULT_USER_TYPE[context.mode];
  const userType: SupportedAuthUserType = defaultUserType || queryUserType || "user";

  const isRoleLocked =
    !allowAllRolesOnAppHost &&
    ((Boolean(forcedMode) && forcedMode !== "unknown") ||
      context.mode === "admin" ||
      context.mode === "app");
  return {
    context,
    mode: context.mode,
    slug: context.slug,
    userType,
    shouldShowRoleSelector: !isRoleLocked && context.mode !== "vendor",
    isVendorMode: context.mode === "vendor",
  };
};

export const getAuthSurfaceHeaderValue = (hostname?: string): string => {
  const context = getDomainHostContext(hostname);
  if (context.mode === "vendor" && context.slug) {
    return `vendor:${context.slug}`;
  }
  return context.mode;
};

export const getAuthCookieNames = (hostname?: string) => {
  const namespace = getAuthSurfaceNamespace(getDomainHostContext(hostname));
  return {
    access: `${ACCESS_COOKIE_NAME}_${namespace}`,
    refresh: `${REFRESH_COOKIE_NAME}_${namespace}`,
    csrf: `${CSRF_COOKIE_NAME}_${namespace}`,
  };
};

export const isVendorUserType = (value: unknown): boolean => {
  if (typeof value !== "string") return false;
  return (
    value.startsWith("vendor:") ||
    value === "international_cargo_vendor" ||
    value === "domestic_logistic_vendor"
  );
};

export const getDomainUserTypeValidationError = (
  mode: DomainLoginMode,
  userType: unknown
): string | null => {
  if (mode === "app" && isTemporarySharedAppLoginHost()) {
    return isAllowedOnTemporarySharedAppHost(userType) ? null : DOMAIN_USER_TYPE_ERRORS.app ?? null;
  }
  if (mode === "vendor" && !isVendorUserType(userType)) {
    return DOMAIN_USER_TYPE_ERRORS.vendor ?? "Invalid login domain.";
  }
  const lockedUserType = MODE_LOCKED_USER_TYPE[mode];
  if (lockedUserType && userType !== lockedUserType) {
    return DOMAIN_USER_TYPE_ERRORS[mode] ?? "Invalid login domain.";
  }
  return null;
};

export const isWorkspaceAllowedForVendor = (
  expectedWorkspaceID?: string,
  actualWorkspaceID?: string
): boolean => {
  if (!expectedWorkspaceID || !actualWorkspaceID) return true;
  return expectedWorkspaceID === actualWorkspaceID;
};

export const getWorkspaceIdFromCurrentProfile = (profile: unknown): string | undefined => {
  const payload = (profile ?? {}) as {
    workspace?: string | { _id?: string };
    workspaceID?: string;
    workspaceId?: string;
  };
  return extractWorkspaceId(payload);
};

export const getWorkspaceIdFromValidateOtp = (otpPayload: unknown): string | undefined => {
  const payload = (otpPayload ?? {}) as {
    workspace?: string | { _id?: string };
    workspaceID?: string;
    workspaceId?: string;
  };
  return extractWorkspaceId(payload);
};

export const resolveVendorDomainSession = async (
  authMode: AuthModeResolution,
  lookupVendorBySlug: (slug: string) => Promise<VendorDomainLookupResponse>
): Promise<{ detail: VendorDomainSession | null; invalid: boolean }> => {
  if (!authMode.isVendorMode || !authMode.slug) {
    clearVendorDomainSession();
    return { detail: null, invalid: false };
  }

  const cachedDetail = getVendorDomainSession();
  if (cachedDetail?.slug === authMode.slug) {
    return { detail: cachedDetail, invalid: false };
  }

  const response = await lookupVendorBySlug(authMode.slug);
  if (!response?.exists) {
    clearVendorDomainSession();
    return { detail: null, invalid: true };
  }

  const detail: VendorDomainSession = {
    slug: authMode.slug,
    workspaceID: response?.workspaceId,
    vendorName: response?.vendorName,
    vendorLogo: response?.vendorLogo,
  };
  setVendorDomainSession(detail);
  return { detail, invalid: false };
};

export const setVendorDomainSession = (payload: VendorDomainSession) => {
  setSessionValue(VENDOR_SESSION_KEY, JSON.stringify(payload));
};

export const getVendorDomainSession = (): VendorDomainSession | null => {
  const value = getSessionValue(VENDOR_SESSION_KEY);
  if (!value) return null;
  try {
    return JSON.parse(value) as VendorDomainSession;
  } catch {
    return null;
  }
};

export const clearVendorDomainSession = () => {
  removeSessionValue(VENDOR_SESSION_KEY);
};
