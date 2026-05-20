import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getAuthCookieNames, resolveAuthMode } from "./domainAuth";

describe("domainAuth", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_AUTH_MODE", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("blocks reserved non-auth subdomains from rendering the auth surface", () => {
    expect(resolveAuthMode({ hostname: "backend.hyre.com.np" })).toMatchObject({
      mode: "unknown",
      shouldShowRoleSelector: false,
      isVendorMode: false,
      isInvalidHost: true,
    });

    expect(getAuthCookieNames("backend.hyre.com.np")).toMatchObject({
      access: "hyre_at_unknown",
      refresh: "hyre_rt_unknown",
      csrf: "hyre_csrf_unknown",
    });
  });

  it("blocks short invalid subdomains without treating them as vendor domains", () => {
    expect(resolveAuthMode({ hostname: "a.hyre.com.np", queryUserType: "user" })).toMatchObject({
      mode: "unknown",
      userType: "user",
      shouldShowRoleSelector: false,
      isVendorMode: false,
      isInvalidHost: true,
    });
  });

  it("blocks forced vendor mode when the configured vendor slug is invalid", () => {
    vi.stubEnv("VITE_AUTH_MODE", "vendor");
    vi.stubEnv("VITE_AUTH_VENDOR_SLUG", "a");

    expect(resolveAuthMode()).toMatchObject({
      mode: "vendor",
      slug: undefined,
      shouldShowRoleSelector: false,
      isVendorMode: true,
      isInvalidHost: true,
    });
  });

  it("keeps forced vendor mode active when the configured vendor slug is valid", () => {
    vi.stubEnv("VITE_AUTH_MODE", "vendor");
    vi.stubEnv("VITE_AUTH_VENDOR_SLUG", "abc");

    expect(resolveAuthMode()).toMatchObject({
      mode: "vendor",
      slug: "abc",
      shouldShowRoleSelector: false,
      isVendorMode: true,
      isInvalidHost: false,
    });
  });
});
