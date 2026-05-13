import { getBaseUrl } from "@/config/envConfig";
import axios from "axios";
import { cookieHelper } from "../utils/cookies.utils";
import { ACCESS_TOKEN_KEY } from "@/constants/auth.constants";
import { IGenericErrorResponse } from "@/types/response.type";
import { authService } from "@/modules/auth/services/auth.service";

//* INITIALIZE AXIOS WITH BASE CONFIGURATION
const instance = axios.create({
  baseURL: getBaseUrl(),
  timeout: 60000, //* SET A REQUEST TIMEOUT OF 60 SECONDS
  withCredentials: true, //* ENABLE SENDING COOKIES (REFRESH TOKENS) WITH CROSS-ORIGIN REQUESTS
});

//* AUTHENTICATION REFRESH STATE MANAGEMENT
let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

//* NOTIFY ALL QUEUED REQUESTS WHEN TOKEN IS RENEWED
function onRefreshed(token: string) {
  refreshSubscribers.forEach((callback) => callback(token));
  refreshSubscribers = [];
}

//* ADD FAILED REQUESTS TO THE WAIT QUEUE
function addRefreshSubscriber(callback: (token: string) => void) {
  refreshSubscribers.push(callback);
}

//* REQUEST INTERCEPTOR: ATTACH AUTHENTICATION TOKEN AUTOMATICALLY
instance.interceptors.request.use(
  (config) => {
    // Reset redirect flag when making new requests (not to error pages)
    // if (
    //   config.url &&
    //   !config.url.includes("/error") &&
    //   !config.url.includes("/network-error")
    // ) {
    //   isRedirectingToError = false;
    // }

    const accessToken = cookieHelper.get(ACCESS_TOKEN_KEY); //* RETRIEVE THE ACCESS TOKEN FROM BROWSER COOKIES
    if (
      accessToken &&
      !config.url?.includes("/auth/login") &&
      !config.url?.includes("/auth/refresh")
    ) {
      config.headers.Authorization = `Bearer ${accessToken}`; //* IF TOKEN EXISTS, ATTACH IT TO THE AUTHORIZATION HEADER AS A BEARER TOKEN
    }
    return config;
  },
  (error) => Promise.reject(error), //* HANDLE ERRORS THAT OCCUR BEFORE THE REQUEST IS SENT
);

//* RESPONSE INTERCEPTOR: STANDARDIZE SUCCESS AND ERROR DATA SHAPES -- HANDLE SUCCESS AND AUTOMATIC TOKEN REFRESH
instance.interceptors.response.use(
  (response) => {
    // console.log(response);
    return response;
  },
  //* STANDARDIZE THE ERROR OBJECT FOR CONSISTENT UI NOTIFICATIONS (E.G., TOASTS)
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const errorMessage = error.response?.data?.message || "";

    //* HANDLE 401 UNAUTHORIZED: ATTEMPT TOKEN REFRESH
    if (status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        //* WAIT FOR THE REFRESH PROCESS ALREADY IN PROGRESS
        return new Promise((resolve) => {
          addRefreshSubscriber((token: string) => {
            originalRequest.headers["Authorization"] = `Bearer ${token}`;
            resolve(instance(originalRequest));
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        //* CALL BACKEND REFRESH ENDPOINT
        const response = await authService.getNewAccessToken();
        const newAccessToken = response.data.accessToken;

        //* UPDATE AXIOS DEFAULTS FOR FUTURE REQUESTS
        instance.defaults.headers.common["Authorization"] =
          `Bearer ${newAccessToken}`;

        //* RESUME ALL QUEUED REQUESTS
        onRefreshed(newAccessToken);

        //* RETRY THE ORIGINAL FAILED REQUEST
        originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
        return instance(originalRequest);
      } catch (refreshError) {
        //* IF REFRESH FAILS, CLEAR SESSION AND LOGOUT
        authService.logout();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    //* STANDARDIZE ERROR OBJECT FOR UI FEEDBACK
    const errorResponse: IGenericErrorResponse = {
      statusCode: status || 500,
      message: errorMessage || "Something went wrong",
      success: false,
      errorMessages:
        error.response?.data?.errorMessages ||
        errorMessage ||
        "An unknown error occurred",
    };

    return Promise.reject(errorResponse);
  },
);

export { instance as axiosInstance };

// ? ============== PRIMARY : WORKING PROPERLY ===============
// export { axiosInstance };
// import { getBaseUrl } from "@/config/envConfig";
// import axios from "axios";
// import { cookieHelper } from "../cookies.utils";
// import { ACCESS_TOKEN_KEY } from "@/constants/auth.constants";

// //* INITIALIZE AXIOS WITH BASE CONFIGURATION
// const axiosInstance = axios.create({
//   baseURL: getBaseUrl(),
//   timeout: 60000, //* SET A REQUEST TIMEOUT OF 60 SECONDS
//   withCredentials: true, //* ENABLE SENDING COOKIES (REFRESH TOKENS) WITH CROSS-ORIGIN REQUESTS
// });

// //* REQUEST INTERCEPTOR: ATTACH AUTHENTICATION TOKEN AUTOMATICALLY
// axiosInstance.interceptors.request.use(
//   (config) => {
//     const accessToken = cookieHelper.get(ACCESS_TOKEN_KEY); //* RETRIEVE THE ACCESS TOKEN FROM BROWSER COOKIES
//     if (
//       accessToken &&
//       !config.url?.includes("/auth/login") &&
//       !config.url?.includes("/auth/refresh")
//     ) {
//       config.headers.Authorization = `Bearer ${accessToken}`; //* IF TOKEN EXISTS, ATTACH IT TO THE AUTHORIZATION HEADER AS A BEARER TOKEN
//     }
//     return config;
//   },
//   (error) => Promise.reject(error), //* HANDLE ERRORS THAT OCCUR BEFORE THE REQUEST IS SENT
// );

// //* RESPONSE INTERCEPTOR: STANDARDIZE SUCCESS AND ERROR DATA SHAPES
// axiosInstance.interceptors.response.use(
//   (response) => {
//     // console.log(response);
//     return response;
//   },
//   //* STANDARDIZE THE ERROR OBJECT FOR CONSISTENT UI NOTIFICATIONS (E.G., TOASTS)
//   (error) => {
//     const errorResponse = {
//       statusCode: error.response?.status || 500, //* CAPTURE THE HTTP STATUS CODE OR DEFAULT TO 500 INTERNAL SERVER ERROR
//       message: error.response?.data?.message || "An unexpected error occurred", //* EXTRACT BACKEND ERROR MESSAGE OR PROVIDE A GENERIC FALLBACK
//       success: false, //* EXPLICITLY MARK THE OPERATION AS UNSUCCESSFUL
//     };
//     return Promise.reject(errorResponse); //* REJECT THE PROMISE SO TANSTACK QUERY CAN CATCH IT IN THE ONERROR BLOCK
//   },
// );

// export { axiosInstance };
