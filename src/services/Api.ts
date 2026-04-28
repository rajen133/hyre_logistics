import axios, {
  AxiosError,
  AxiosHeaders,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from "axios";
import { BASE_URL } from "configs";
import { dispatchSessionExpired, getAuthSurfaceHeaderValue, getCsrfToken } from "utils";
import { captureApiException } from "services/monitoring/sentry";

type TokenType = "access" | "refresh";

type ApiError = Error | AxiosError | unknown;

function Api() {
  const REQUEST_TIMEOUT_MS = 20_000;
  const REFRESH_TOKEN_URL = "/api/v1/user/refresh-access-token";
  const LOGOUT_URL = "/api/v1/user/logout";
  const AUTH_SURFACE_HEADER_NAME = "X-Auth-Surface";

  let refreshInFlight: Promise<void> | null = null;
  let sessionResetInFlight: Promise<void> | null = null;
  let authClient: AxiosInstance | null = null;
  let publicClient: AxiosInstance | null = null;

  const getErrorMessage = (data: unknown): string | null => {
    if (!data || typeof data !== "object" || !("message" in data)) {
      return null;
    }
    const message = (data as { message?: unknown }).message;
    return typeof message === "string" && message.trim() ? message : null;
  };

  const normalizeError = (error: AxiosError): ApiError => {
    const acceptHeader =
      (error.config?.headers as Record<string, string> | undefined)?.Accept ||
      (error.response?.config?.headers as Record<string, string> | undefined)?.Accept;

    if (acceptHeader === "text/x-vite-ping") {
      return error;
    }

    if (error.response?.status === 401) {
      return Object.assign(new Error(getErrorMessage(error.response?.data) ?? "Login expired"), {
        status: 401,
      });
    }

    if (error.response?.status === 404) {
      return Object.assign(new Error(getErrorMessage(error.response?.data) ?? "Routes not found"), {
        status: 404,
      });
    }

    if (error.response?.data) {
      return error.response.data;
    }

    return error.response ?? error;
  };

  const handleSuccess = (response: AxiosResponse) => {
    if (response.status === 200) {
      return response.data;
    }
    return response;
  };

  const refreshAccessToken = async (): Promise<void> => {
    const csrfToken = getCsrfToken();
    const authSurface = getAuthSurfaceHeaderValue();
    await axios.get(`${BASE_URL}${REFRESH_TOKEN_URL}`, {
      withCredentials: true,
      timeout: REQUEST_TIMEOUT_MS,
      headers: {
        Accept: "application/json",
        [AUTH_SURFACE_HEADER_NAME]: authSurface,
        ...(csrfToken ? { "X-CSRF-Token": csrfToken } : {}),
      },
    });
  };

  const refreshAccessTokenOnce = async (): Promise<void> => {
    if (refreshInFlight === null) {
      refreshInFlight = refreshAccessToken().finally(() => {
        refreshInFlight = null;
      });
    }
    await refreshInFlight;
  };

  const resetSession = async (): Promise<void> => {
    const csrfToken = getCsrfToken();
    const authSurface = getAuthSurfaceHeaderValue();
    await axios
      .delete(`${BASE_URL}${LOGOUT_URL}`, {
        withCredentials: true,
        timeout: REQUEST_TIMEOUT_MS,
        headers: {
          Accept: "application/json",
          [AUTH_SURFACE_HEADER_NAME]: authSurface,
          ...(csrfToken ? { "X-CSRF-Token": csrfToken } : {}),
        },
      })
      .catch(() => {
        // Best-effort cleanup endpoint; ignore failures to avoid masking original auth error.
      });
  };

  const resetSessionOnce = async (): Promise<void> => {
    if (sessionResetInFlight === null) {
      sessionResetInFlight = resetSession().finally(() => {
        sessionResetInFlight = null;
      });
    }
    await sessionResetInFlight;
  };

  const handleAuthError = async (error: AxiosError) => {
    captureApiException(error);
    const errorConfig = (error.config ?? {}) as AxiosRequestConfig & { _retry?: boolean };
    const errorUrl = String(errorConfig.url || "");
    const isAuthPath = errorUrl.includes(REFRESH_TOKEN_URL) || errorUrl.includes(LOGOUT_URL);

    if (
      error.response?.status === 401 &&
      errorConfig.withCredentials !== false &&
      !errorConfig._retry &&
      !isAuthPath
    ) {
      try {
        errorConfig._retry = true;
        await refreshAccessTokenOnce();

        if (!errorConfig.headers || typeof errorConfig.headers !== "object") {
          errorConfig.headers = {};
        }

        const csrfToken = getCsrfToken();
        if (csrfToken) {
          const headers = AxiosHeaders.from(errorConfig.headers);
          headers.set("X-CSRF-Token", csrfToken);
          errorConfig.headers = headers;
        }

        return getAuthClient().request(errorConfig);
      } catch {
        await resetSessionOnce();
        dispatchSessionExpired({ message: "Login expired" });
        throw new Error("Login expired");
      }
    }

    if (error.response?.status === 401 && errorConfig.withCredentials !== false && !isAuthPath) {
      await resetSessionOnce();
      dispatchSessionExpired({
        message: getErrorMessage(error.response?.data) ?? "Login expired",
      });
      throw new Error(getErrorMessage(error.response?.data) ?? "Login expired");
    }

    throw normalizeError(error);
  };

  const handlePublicError = (error: AxiosError) => {
    captureApiException(error);
    throw normalizeError(error);
  };

  const createClient = (withCredentials: boolean, withCsrfHeader: boolean): AxiosInstance => {
    const client = axios.create({
      baseURL: BASE_URL,
      withCredentials,
      timeout: REQUEST_TIMEOUT_MS,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });

    if (withCsrfHeader) {
      client.interceptors.request.use((config) => {
        const headers = AxiosHeaders.from(config.headers);
        headers.set(AUTH_SURFACE_HEADER_NAME, getAuthSurfaceHeaderValue());
        const csrfToken = getCsrfToken();
        if (csrfToken) {
          headers.set("X-CSRF-Token", csrfToken);
        }
        config.headers = headers;
        return config;
      });
    } else {
      client.interceptors.request.use((config) => {
        const headers = AxiosHeaders.from(config.headers);
        headers.set(AUTH_SURFACE_HEADER_NAME, getAuthSurfaceHeaderValue());
        config.headers = headers;
        return config;
      });
    }

    client.interceptors.response.use(
      (response) => handleSuccess(response),
      withCredentials ? handleAuthError : handlePublicError
    );

    return client;
  };

  const getAuthClient = (): AxiosInstance => {
    if (!authClient) {
      authClient = createClient(true, true);
    }
    return authClient;
  };

  const getPublicClient = (): AxiosInstance => {
    if (!publicClient) {
      publicClient = createClient(false, false);
    }
    return publicClient;
  };

  async function getApi(url: string, body?: unknown) {
    return await getAuthClient().get(url, { params: body });
  }

  async function getPublicApi(url: string, body?: unknown) {
    return await getPublicClient().get(url, { params: body });
  }

  async function getBlobResApi(url: string, body?: unknown) {
    return await getAuthClient().get(url, {
      params: body,
      responseType: "blob",
    });
  }

  async function postApi(url: string, body: unknown) {
    return await getAuthClient().post(url, body);
  }

  async function postPublicApi(url: string, body: unknown) {
    return await getPublicClient().post(url, body);
  }

  async function putApi(url: string, body?: unknown) {
    return await getAuthClient().put(url, body);
  }

  async function putPublicApi(url: string, body?: unknown) {
    return await getPublicClient().put(url, body);
  }

  async function deleteApi(
    url: string,
    body?: unknown,
    config?: {
      tokenType: TokenType;
    }
  ) {
    void config;
    return await getAuthClient().delete(url, {
      data: body,
    });
  }

  async function postFormApi(url: string, body?: unknown) {
    return await getAuthClient().post(url, body, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  }

  return {
    getApi,
    getPublicApi,
    postApi,
    postPublicApi,
    putApi,
    putPublicApi,
    deleteApi,
    postFormApi,
    getBlobResApi,
    utils: { normalizeError, handleSuccess },
  };
}

export default Api;
