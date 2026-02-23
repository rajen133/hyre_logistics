export type DomainLoginMode = "admin" | "app" | "vendor" | "unknown";

export interface DomainHostContext {
  mode: DomainLoginMode;
  slug?: string;
}

export interface VendorDomainSession {
  slug: string;
  workspaceID?: string;
  vendorName?: string;
  vendorLogo?: string;
}

export type SupportedAuthUserType = "hyre" | "user" | "vendor:international_cargo";

export interface AuthModeResolution {
  context: DomainHostContext;
  mode: DomainLoginMode;
  slug?: string;
  forcedUserType?: SupportedAuthUserType;
  userType: SupportedAuthUserType;
  isRoleLocked: boolean;
  shouldShowRoleSelector: boolean;
  isVendorMode: boolean;
}

export interface VendorDomainLookupResponse {
  exists?: boolean;
  workspaceId?: string;
  vendorName?: string;
  vendorLogo?: string;
}

const VENDOR_SESSION_KEY = "vendor_domain_session";
const VENDOR_SLUG_REGEX = /^[a-z][a-z0-9-]{2,9}$/;
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);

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

const normalizeForcedUserType = (value?: string): SupportedAuthUserType | undefined => {
  const normalized = (value || "").trim().toLowerCase();
  if (!normalized) return undefined;
  if (normalized === "hyre" || normalized === "admin") return "hyre";
  if (normalized === "user" || normalized === "app") return "user";
  if (
    normalized === "vendor:international_cargo" ||
    normalized === "vendor:domestic_logistic" ||
    normalized === "vendor" ||
    normalized === "courier"
  ) {
    return "vendor:international_cargo";
  }
  return undefined;
};

const normalizeQueryUserType = (value?: string | null): SupportedAuthUserType | undefined => {
  const normalized = (value || "").trim().toLowerCase();
  if (normalized === "hyre") return "hyre";
  if (normalized === "user") return "user";
  if (normalized === "vendor:international_cargo") return "vendor:international_cargo";
  return undefined;
};

export const getForcedAuthUserType = (): SupportedAuthUserType | undefined =>
  normalizeForcedUserType(import.meta.env.VITE_AUTH_FORCE_USER_TYPE as string | undefined);

export const getDomainHostContext = (hostname?: string): DomainHostContext => {
  const forcedMode = normalizeMode(import.meta.env.VITE_AUTH_FORCE_MODE as string | undefined);
  const forcedSlug = normalizeVendorSlug(import.meta.env.VITE_AUTH_FORCE_VENDOR_SLUG as string);
  const forcedUserType = getForcedAuthUserType();

  if (forcedMode) {
    return forcedMode === "vendor" ? { mode: "vendor", slug: forcedSlug } : { mode: forcedMode };
  }

  const host = (
    hostname || (typeof window !== "undefined" ? window.location.hostname : "")
  ).toLowerCase();
  if (!host) return { mode: "unknown" };
  if (LOCAL_HOSTS.has(host)) {
    if (forcedUserType === "hyre") return { mode: "admin" };
    if (forcedUserType === "user") return { mode: "app" };
    if (forcedUserType?.startsWith("vendor:")) return { mode: "vendor", slug: forcedSlug };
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
  const forcedUserType = getForcedAuthUserType();
  const queryUserType = normalizeQueryUserType(input?.queryUserType);

  const userType: SupportedAuthUserType = (() => {
    if (forcedUserType) return forcedUserType;
    if (context.mode === "admin") return "hyre";
    if (context.mode === "app") return "user";
    if (context.mode === "vendor") return "vendor:international_cargo";
    if (queryUserType) return queryUserType;
    return "user";
  })();

  const isRoleLocked =
    Boolean(forcedUserType) || context.mode === "admin" || context.mode === "app";
  return {
    context,
    mode: context.mode,
    slug: context.slug,
    forcedUserType,
    userType,
    isRoleLocked,
    shouldShowRoleSelector: !isRoleLocked && context.mode !== "vendor",
    isVendorMode: context.mode === "vendor",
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
  if (mode === "admin" && userType !== "hyre") {
    return "Admin login is only allowed on admin domain.";
  }
  if (mode === "app" && userType !== "user") {
    return "User login is only allowed on app domain.";
  }
  if (mode === "vendor" && !isVendorUserType(userType)) {
    return "Only vendor login is allowed on vendor domains.";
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
  const payload = profile as { workspace?: { _id?: string } };
  return payload?.workspace?._id;
};

export const getWorkspaceIdFromValidateOtp = (otpPayload: unknown): string | undefined => {
  const payload = otpPayload as {
    workspace?: string | { _id?: string };
    workspaceID?: string;
    workspaceId?: string;
  };
  if (typeof payload?.workspace === "string") return payload.workspace;
  if (payload?.workspace && typeof payload.workspace === "object") return payload.workspace._id;
  return payload?.workspaceID || payload?.workspaceId;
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
  if (typeof window === "undefined") return;
  sessionStorage.setItem(VENDOR_SESSION_KEY, JSON.stringify(payload));
};

export const getVendorDomainSession = (): VendorDomainSession | null => {
  if (typeof window === "undefined") return null;
  const value = sessionStorage.getItem(VENDOR_SESSION_KEY);
  if (!value) return null;
  try {
    return JSON.parse(value) as VendorDomainSession;
  } catch {
    return null;
  }
};

export const clearVendorDomainSession = () => {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(VENDOR_SESSION_KEY);
};
