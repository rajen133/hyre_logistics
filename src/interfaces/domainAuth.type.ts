import { UserType } from "./enum.interface";

export type DomainLoginMode = "admin" | "app" | "vendor" | "unknown";

export interface DomainHostContext {
  mode: DomainLoginMode;
  slug?: string;
  isInvalidHost?: boolean;
}

export interface VendorDomainSession {
  slug: string;
  loginSpace?: string;
  vendorId?: string;
  vendorName?: string;
  vendorLogo?: string;
}

export type SupportedAuthUserType =
  | UserType.HYRE
  | UserType.USER
  | UserType.INTERNATIONAL_CARGO_VENDOR;

export interface AuthModeResolution {
  context: DomainHostContext;
  mode: DomainLoginMode;
  slug?: string;
  userType: SupportedAuthUserType;
  shouldShowRoleSelector: boolean;
  isVendorMode: boolean;
  isInvalidHost: boolean;
}

export interface VendorDomainLookupResponse {
  exists?: boolean;
  loginSpace?: string;
  vendorId?: string;
  vendorName?: string;
  vendorLogo?: string;
}
