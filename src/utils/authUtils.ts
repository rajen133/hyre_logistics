import { AuthTokenENUM } from "interfaces";

export const getAuthToken = (
  type: AuthTokenENUM = AuthTokenENUM.accessToken
) => {
  let token = localStorage.getItem(type);

  return token;
};

export const clearAuthToken = (
  type: AuthTokenENUM = AuthTokenENUM.accessToken
) => {
  localStorage.removeItem(type);
};

export const setAuthToken = (
  token: string,
  type: AuthTokenENUM = AuthTokenENUM.accessToken
) => {
  localStorage.setItem(type, `Bearer ${token}`);
};
