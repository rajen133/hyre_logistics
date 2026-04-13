import { afterEach, describe, expect, it, vi } from "vitest";
import { getAuthCookieNames, resolveAuthMode } from "./domainAuth";

describe("domainAuth", () => {
  vi.stubEnv("VITE_AUTH_MODE", "");

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("does not treat the backend host as a vendor domain", () => {
    expect(resolveAuthMode({ hostname: "backend.hyre.com.np" })).toMatchObject({
      mode: "unknown",
      shouldShowRoleSelector: true,
      isVendorMode: false,
    });

    expect(getAuthCookieNames("backend.hyre.com.np")).toMatchObject({
      access: "hyre_at_unknown",
      refresh: "hyre_rt_unknown",
      csrf: "hyre_csrf_unknown",
    });
  });
});
