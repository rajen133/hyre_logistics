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

const VENDOR_SESSION_KEY = "vendor_domain_session";
const VENDOR_SLUG_REGEX = /^[a-z][a-z0-9-]{2,9}$/;

export const getDomainHostContext = (hostname?: string): DomainHostContext => {
  const host = (
    hostname || (typeof window !== "undefined" ? window.location.hostname : "")
  ).toLowerCase();
  if (!host) return { mode: "unknown" };
  if (host === "localhost" || host === "127.0.0.1") {
    // Local development: allow role selection without host switching.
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
