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
  userType: SupportedAuthUserType;
  shouldShowRoleSelector: boolean;
  isVendorMode: boolean;
}

export interface VendorDomainLookupResponse {
  exists?: boolean;
  workspaceId?: string;
  vendorName?: string;
  vendorLogo?: string;
}
