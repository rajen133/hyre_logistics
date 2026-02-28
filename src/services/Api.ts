import axios from "axios";
import { BASE_URL } from "configs"; // Importing the API configuration
import { getCsrfToken, hasSessionHint } from "utils"; // Importing the utility function to retrieve the authentication token

/**
 * API Utility Class for managing HTTP requests with Axios.
 */
function Api() {
  const REFRESH_TOKEN_URL = "/api/v1/user/refresh-access-token";
  const LOGOUT_URL = "/api/v1/user/logout";
  let refreshInFlight: Promise<void> | null = null;
  let retryInstance: ReturnType<typeof apiAxiosInstance> | null = null;

  const refreshAccessToken = async (): Promise<void> => {
    const csrfToken = getCsrfToken();
    await axios.get(`${BASE_URL}${REFRESH_TOKEN_URL}`, {
      withCredentials: true,
      headers: {
        Accept: "application/json",
        ...(csrfToken ? { "X-CSRF-Token": csrfToken } : {}),
      },
    });
  };

  const refreshAccessTokenOnce = async (): Promise<void> => {
    if (!refreshInFlight) {
      refreshInFlight = refreshAccessToken().finally(() => {
        refreshInFlight = null;
      });
    }
    await refreshInFlight;
  };

  const handleError = (error) => {
    // Ignore Vite dev-server ping
    const acceptHeader = error?.config?.headers?.Accept || error?.response?.config?.headers?.Accept;
    if (acceptHeader === "text/x-vite-ping") {
      return Promise.reject(error);
    }
    const errorConfig = error?.config || {};
    const errorUrl = String(errorConfig?.url || "");

    if (
      error?.response?.status === 401 &&
      hasSessionHint() &&
      !errorConfig?._retry &&
      !errorUrl.includes(REFRESH_TOKEN_URL) &&
      !errorUrl.includes(LOGOUT_URL)
    ) {
      return (async () => {
        try {
          errorConfig._retry = true;
          await refreshAccessTokenOnce();
          const csrfToken = getCsrfToken();
          if (!errorConfig.headers || typeof errorConfig.headers !== "object") {
            errorConfig.headers = {};
          }
          errorConfig.headers["X-CSRF-Token"] = csrfToken;
          if (!retryInstance) {
            retryInstance = apiAxiosInstance();
          }
          return retryInstance.request(errorConfig);
        } catch {
          throw new Error("Login expired");
        }
      })();
    }
    // Handling 401 - Unauthorized Error (e.g. expired token)
    if (error?.response?.status === 401) {
      throw error?.response?.data?.message
        ? new Error(error?.response?.data?.message)
        : new Error("Login expired");
    }
    // Handling 404 - Not Found Error (e.g. wrong API routes)
    else if (error?.response?.status === 404) {
      throw error?.response?.data?.message
        ? new Error(error?.response?.data?.message)
        : new Error("Routes not found");
    }
    // Handling other types of errors
    else {
      if (error?.response?.data) {
        throw error?.response?.data; // Return specific data error message
      } else {
        throw error?.response; // Return a general error response
      }
    }
  };

  const handleSuccess = (response: any) => {
    // If the response status is 200 (OK), return the response data.
    if (response?.status === 200) {
      return response?.data;
    }
    // Otherwise, return the entire response object.
    return response;
  };

  const apiAxiosInstance = (tokenType: "access" | "refresh" = "access") => {
    void tokenType;
    const csrfToken = getCsrfToken();
    const axiosInstance = axios.create({
      baseURL: BASE_URL, // Set base URL for API requests
      withCredentials: true,
      headers: {
        "Content-Type": "application/json", // Set content type as JSON
        Accept: "application/json", // Accept JSON responses
        ...(csrfToken ? { "X-CSRF-Token": csrfToken } : {}),
      },
    });

    // Add interceptors for handling responses and errors globally
    axiosInstance.interceptors.response.use(handleSuccess, handleError);
    return axiosInstance;
  };

  async function getApi(url: string, body?: any) {
    try {
      return await apiAxiosInstance().get(url, {
        params: body, // Attach query parameters to the GET request
      });
    } catch (err: any) {
      throw err; // Throw error for further handling
    }
  }

  async function getBlobResApi(url: string, body?: any) {
    try {
      return await apiAxiosInstance().get(url, {
        params: body,
        responseType: "blob", // Expect a blob response type (e.g., files or images)
      });
    } catch (err: any) {
      throw err;
    }
  }

  async function postApi(url: string, body: any) {
    try {
      // Make POST request with body data
      return await apiAxiosInstance().post(url, body); // Return the response
    } catch (err: any) {
      throw err; // Throw error for further handling
    }
  }

  async function putApi(url: string, body?: any) {
    try {
      // Make PUT request with body data
      return await apiAxiosInstance().put(url, body);
    } catch (err: any) {
      throw err;
    }
  }

  async function deleteApi(
    url: string,
    body?: any,
    config?: {
      tokenType: "access" | "refresh";
    }
  ) {
    try {
      return await apiAxiosInstance(config?.tokenType).delete(url, {
        data: body, // Attach data to the DELETE request
      });
    } catch (err: any) {
      throw err;
    }
  }

  async function postFormApi(url: string, body?: any) {
    try {
      return await apiAxiosInstance().post(url, body, {
        headers: {
          "Content-Type": "multipart/form-data", // Specify multipart/form-data for file uploads
        },
      });
    } catch (err) {
      throw err;
    }
  }

  // Return the API methods and utility functions for use in other parts of the app
  return {
    getApi,
    postApi,
    putApi,
    deleteApi,
    postFormApi,
    getBlobResApi,
    utils: { handleError, handleSuccess }, // Expose error and success handling methods
  };
}

export default Api;
