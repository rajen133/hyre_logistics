// @vitest-environment jsdom

import { describe, expect, it } from "vitest";
import { getSanitizedReturnUrl } from "./returnUrl";

describe("returnUrl", () => {
  it("accepts internal return URLs", () => {
    expect(getSanitizedReturnUrl("/order/activity/details/123?tab=timeline#notes")).toBe(
      "/order/activity/details/123?tab=timeline#notes"
    );
  });

  it("rejects external return URLs", () => {
    expect(getSanitizedReturnUrl("https://evil.example.com/phish")).toBeNull();
  });

  it("rejects auth surface return URLs", () => {
    expect(getSanitizedReturnUrl("/login/otp?email=test@example.com")).toBeNull();
    expect(getSanitizedReturnUrl("/?userType=hyre")).toBeNull();
  });
});
