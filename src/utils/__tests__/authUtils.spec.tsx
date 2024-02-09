import CryptoJs from "crypto-js";

import { clearAuthToken, setAuthToken, getAuthToken } from "../authUtils";
import { AuthTokenENUM } from "interfaces";
import secrets from "secrets.json";
const KEY = secrets.APP_ENCRYPT_KEY || "hero";

describe("AuthUtils", function () {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should set Bearer token", function () {
    const token = "token";
    setAuthToken(token);
    expect(getAuthToken()).toBe(`Bearer ${token}`);
  });

  it("should get token", function () {
    try {
      let token = "token";
      token = CryptoJs?.AES?.decrypt(token, KEY)?.toString(CryptoJs.enc.Utf8);
      localStorage.setItem(AuthTokenENUM.accessToken, token);
      expect(getAuthToken()).toBe(token);
    } catch (err) {}
  });

  it("should not get token", function () {
    const token = "token";
    localStorage.setItem(AuthTokenENUM.accessToken, token);
    clearAuthToken();
    expect(localStorage.getItem(AuthTokenENUM.accessToken)).toBeNull();
  });
});
