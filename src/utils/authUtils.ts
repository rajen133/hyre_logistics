import CryptoJs from "crypto-js";
import { AuthTokenENUM } from "interfaces";
import secrets from "secrets";
import moment from "moment";

const KEY = secrets.APP_ENCRYPT_KEY;

export const getAuthToken = (
  type: AuthTokenENUM = AuthTokenENUM.accessToken
) => {
  try {
    let token = localStorage.getItem(type);
    if (token) {
      token = CryptoJs.AES.decrypt(token, KEY).toString(CryptoJs.enc.Utf8);
    }
    return token;
  } catch (err) {
    clearAuthToken(type);
  }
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
  token = `Bearer ${token}`;
  token = CryptoJs.AES.encrypt(token, KEY).toString();
  localStorage.setItem(type, token);
};

export const setSkipChangePasswordCookie = () => {
  document.cookie = `skip_change_password=true; expires=${moment()
    .add(15, "day")
    ?.toDate()}`;
};

export const isSkipChangePasswordCookieExists = () => {
  return document.cookie.toString().includes("skip_change_password");
};
