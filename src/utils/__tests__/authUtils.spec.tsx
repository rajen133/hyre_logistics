import { clearAuthToken, setAuthToken, getAuthToken } from "../authUtils";
import { AuthTokenENUM } from "../../interfaces";

describe("AuthUtils", function () {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should set Bearer token", function () {
    const token = "token";
    setAuthToken(token);
    expect(localStorage.getItem(AuthTokenENUM.accessToken)).toBe(
      `Bearer ${token}`
    );
  });

  it("should get token", function () {
    const token = "token";
    localStorage.setItem(AuthTokenENUM.accessToken, token);
    expect(getAuthToken()).toBe(token);
  });

  it("should get token", function () {
    const token = "token";
    localStorage.setItem(AuthTokenENUM.accessToken, token);
    clearAuthToken();
    expect(localStorage.getItem(AuthTokenENUM.accessToken)).toBeNull();
  });
});
