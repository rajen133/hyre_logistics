import { describe, expect, it } from "vitest";
import { normalizeSuggestedPhoneForCountry } from "./PickupDetailsForm";

describe("normalizeSuggestedPhoneForCountry", () => {
  it("keeps local numbers intact when they only share leading digits with a country code", () => {
    expect(normalizeSuggestedPhoneForCountry("9823119554", "+98")).toBe("9823119554");
  });

  it("strips the explicit international prefix for the selected country", () => {
    expect(normalizeSuggestedPhoneForCountry("+9779858041401", "+977")).toBe("9858041401");
  });

  it("does not guess 00-prefixed values into a local number", () => {
    expect(normalizeSuggestedPhoneForCountry("009779823119554", "+977")).toBe("009779823119554");
  });

  it("does not strip other country codes", () => {
    expect(normalizeSuggestedPhoneForCountry("+919823119554", "+977")).toBe("+919823119554");
  });

  it("does not truncate already-local Nepal numbers", () => {
    expect(normalizeSuggestedPhoneForCountry("9858041401", "+977")).toBe("9858041401");
  });

  it("normalizes formatted international numbers into the local phone value", () => {
    expect(normalizeSuggestedPhoneForCountry("+977-985 804 1401", "+977")).toBe("9858041401");
  });
});
