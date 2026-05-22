import { describe, expect, it } from "vitest";
import { CountryType } from "interfaces";
import { sanitizePhoneInputChange } from "./MyInput";

describe("sanitizePhoneInputChange", () => {
  it("keeps a Nepal local number unchanged when 00 is prepended to the front", () => {
    expect(
      sanitizePhoneInputChange({
        rawValue: "009858041401",
        country: CountryType.NEPAL,
      })
    ).toBeNull();
  });

  it("normalizes an international Nepal number into exactly 10 local digits", () => {
    expect(
      sanitizePhoneInputChange({
        rawValue: "+9779858041401",
        country: CountryType.NEPAL,
      })
    ).toBe("9858041401");
  });

  it("rejects more than 10 Nepal digits when the value is not a Nepal country-code input", () => {
    expect(
      sanitizePhoneInputChange({
        rawValue: "98580414012",
        country: CountryType.NEPAL,
      })
    ).toBeNull();
  });

  it("rejects Nepal numbers that do not start with 97 or 98", () => {
    expect(
      sanitizePhoneInputChange({
        rawValue: "9658041401",
        country: CountryType.NEPAL,
      })
    ).toBeNull();
  });

  it("allows partial Nepal input only when it can still become 97 or 98", () => {
    expect(
      sanitizePhoneInputChange({
        rawValue: "9",
        country: CountryType.NEPAL,
      })
    ).toBe("9");
    expect(
      sanitizePhoneInputChange({
        rawValue: "96",
        country: CountryType.NEPAL,
      })
    ).toBeNull();
  });

  it("allows up to 15 digits for non-Nepal countries", () => {
    expect(
      sanitizePhoneInputChange({
        rawValue: "123456789012345",
        country: CountryType.INDIA,
      })
    ).toBe("123456789012345");
  });
});
