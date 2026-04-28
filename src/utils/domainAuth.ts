import type {
  AuthModeResolution,
  DomainHostContext,
  DomainLoginMode,
  SupportedAuthUserType,
  VendorDomainLookupResponse,
  VendorDomainSession,
} from "interfaces";
import { UserType } from "interfaces";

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
const RESERVED_SUBDOMAINS = new Set(["admin", "app", "api", "backend", "www"]);
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);

type AuthModePolicy = {
  defaultUserType?: SupportedAuthUserType;
  lockedUserType?: SupportedAuthUserType;
  invalidUserTypeError?: string;
};

const MODE_POLICIES: Partial<Record<DomainLoginMode, AuthModePolicy>> = {
  admin: {
    defaultUserType: UserType.HYRE,
    lockedUserType: UserType.HYRE,
    invalidUserTypeError: "Admin login is only allowed on admin domain.",
  },
  app: {
    defaultUserType: UserType.USER,
    lockedUserType: UserType.USER,
    invalidUserTypeError: "Admin login is not allowed on app domain.",
  },
  vendor: {
    defaultUserType: UserType.INTERNATIONAL_CARGO_VENDOR,
    invalidUserTypeError: "Only vendor login is allowed on vendor domains.",
  },
};

const isBrowser = (): boolean => typeof window !== "undefined";

const getRuntimeHostname = (hostname?: string): string =>
  (hostname || (isBrowser() ? window.location.hostname : "")).toLowerCase();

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
  const normalized = (value || "").trim().toLowerCase();

  if (!normalized || normalized === "auto") return undefined;

  if (
    normalized === "admin" ||
    normalized === "app" ||
    normalized === "vendor" ||
    normalized === "unknown"
  ) {
    return normalized;
  }

  return undefined;
};

const normalizeVendorSlug = (value?: string): string | undefined => {
  const slug = (value || "").trim().toLowerCase();
  return slug && VENDOR_SLUG_REGEX.test(slug) ? slug : undefined;
};

const normalizeQueryUserType = (value?: string | null): SupportedAuthUserType | undefined => {
  const normalized = (value || "").trim().toLowerCase();

  if (normalized === UserType.HYRE) return UserType.HYRE;
  if (normalized === UserType.USER) return UserType.USER;
  if (normalized === UserType.INTERNATIONAL_CARGO_VENDOR) {
    return UserType.INTERNATIONAL_CARGO_VENDOR;
  }

  return undefined;
};

export const isVendorUserType = (value: unknown): boolean => {
  if (typeof value !== "string") return false;

  return (
    value.startsWith("vendor:") ||
    value === "international_cargo_vendor" ||
    value === "domestic_logistic_vendor"
  );
};

const getForcedHostContext = (): DomainHostContext | null => {
  const forcedMode = normalizeMode(import.meta.env.VITE_AUTH_MODE as string | undefined);

  if (!forcedMode) return null;

  if (forcedMode === "vendor") {
    return {
      mode: "vendor",
      slug: normalizeVendorSlug(import.meta.env.VITE_AUTH_VENDOR_SLUG as string),
    };
  }

  return { mode: forcedMode };
};

const getHostContextFromHostname = (hostname?: string): DomainHostContext => {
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
  if (RESERVED_SUBDOMAINS.has(subdomain)) return { mode: "unknown" };
  if (VENDOR_SLUG_REGEX.test(subdomain)) return { mode: "vendor", slug: subdomain };

  return { mode: "unknown" };
};

const isRoleLockedForContext = (context: DomainHostContext): boolean => {
  if (context.mode === "vendor") {
    return false;
  }

  if (context.mode === "admin" || context.mode === "app") {
    return true;
  }

  return Boolean(getForcedHostContext());
};

const getDefaultUserTypeForContext = (
  context: DomainHostContext
): SupportedAuthUserType | undefined => {
  return MODE_POLICIES[context.mode]?.defaultUserType;
};

const getAuthSurfaceNamespace = (context: DomainHostContext): string => {
  return context.mode === "vendor" && context.slug ? `vendor_${context.slug}` : context.mode;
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
  return getForcedHostContext() ?? getHostContextFromHostname(hostname);
};

export const getCurrentDashboardType = (hostname?: string): DomainHostContext => {
  return getDomainHostContext(hostname);
};

export const resolveAuthMode = (input?: {
  hostname?: string;
  queryUserType?: string | null;
}): AuthModeResolution => {
  const context = getDomainHostContext(input?.hostname);
  const queryUserType = normalizeQueryUserType(input?.queryUserType);
  const userType = getDefaultUserTypeForContext(context) || queryUserType || UserType.USER;

  return {
    context,
    mode: context.mode,
    slug: context.slug,
    userType,
    shouldShowRoleSelector: !isRoleLockedForContext(context) && context.mode !== "vendor",
    isVendorMode: context.mode === "vendor",
  };
};

export const getAuthSurfaceHeaderValue = (hostname?: string): string => {
  const context = getDomainHostContext(hostname);
  return context.mode === "vendor" && context.slug ? `vendor:${context.slug}` : context.mode;
};

export const getAuthCookieNames = (hostname?: string) => {
  const namespace = getAuthSurfaceNamespace(getDomainHostContext(hostname));

  return {
    access: `${ACCESS_COOKIE_NAME}_${namespace}`,
    refresh: `${REFRESH_COOKIE_NAME}_${namespace}`,
    csrf: `${CSRF_COOKIE_NAME}_${namespace}`,
  };
};

export const getDomainUserTypeValidationError = (
  mode: DomainLoginMode,
  userType: unknown
): string | null => {
  if (mode === "vendor" && !isVendorUserType(userType)) {
    return MODE_POLICIES.vendor?.invalidUserTypeError ?? "Invalid login domain.";
  }

  const lockedUserType = MODE_POLICIES[mode]?.lockedUserType;
  if (lockedUserType && userType !== lockedUserType) {
    return MODE_POLICIES[mode]?.invalidUserTypeError ?? "Invalid login domain.";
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
    workspaceID: response.workspaceId,
    vendorName: response.vendorName,
    vendorLogo: response.vendorLogo,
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
