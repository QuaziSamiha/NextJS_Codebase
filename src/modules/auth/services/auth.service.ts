import { getBaseUrl } from "@/config/envConfig";
import {
  ACCESS_TOKEN_KEY,
  REFRESH_TOKEN_KEY,
} from "@/constants/auth.constants";
import { cookieHelper } from "@/lib/utils/cookies.utils";
import { axiosInstance } from "@/lib/axios/axiosInstance";
import axios from "axios";
import { IDecodedToken } from "../types/auth.types";
import { getDecodedToken } from "../utils/jwt.utils";

export const authService = {
  //* --- API METHODS (USING AXIOS) ---
  /**
   * DECODES THE ACCESS TOKEN TO RETRIEVE USER INFORMATION (ROLE, EMAIL, ETC.)
   * @returns {IDecodedToken | null}
   */
  getUserInfo: (): IDecodedToken | null => {
    const token = cookieHelper.get(ACCESS_TOKEN_KEY);

    if (token) {
      return getDecodedToken<IDecodedToken>(token);
    }

    return null;
  },

  /**
   * HANDLES STANDARD EMAIL/PASSWORD AUTHENTICATION
   */
  login: async (credentials: { email: string; password: string }) => {
    const response = await axiosInstance.post("/auth/login", credentials);
    return response.data;
  },

  /**
   * HANDLES OAUTH/SOCIAL AUTHENTICATION FLOWS
   */
  socialLogin: async (data: {
    email: string;
    firstName: string;
    lastName?: string;
    providerId: string;
    provider: string;
    image?: string;
  }) => {
    const response = await axiosInstance.post("/auth/social-auth", data);
    return response.data;
  },

  /**
   * CALLS BACKEND REFRESH ENDPOINT TO OBTAIN A NEW ACCESS TOKEN
   * USES RAW AXIOS TO BYPASS INTERCEPTORS AND PREVENT INFINITE LOOPS
   */
  getNewAccessToken: async () => {
    const refreshToken = cookieHelper.get(REFRESH_TOKEN_KEY);
    return axios.post(
      `${getBaseUrl()}/auth/refresh`,
      { refreshToken },
      {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      },
    );
  },

  //* --- HELPER METHODS (CLIENT-SIDE ONLY) ---

  /**
   * SYNCHRONOUSLY CHECKS IF A VALID ACCESS TOKEN EXISTS IN COOKIES
   */
  isLoggedIn: (): boolean => {
    const token = cookieHelper.get(ACCESS_TOKEN_KEY);
    return !!token; //* CONVERTS TRUTHY/FALSY TOKEN TO BOOLEAN
  },

  /**
   * CLEARS ALL AUTHENTICATION DATA AND REDIRECTS TO HOME
   */
  logout: () => {
    cookieHelper.remove(ACCESS_TOKEN_KEY);
    cookieHelper.remove(REFRESH_TOKEN_KEY);
    //* PREVENTS ACCESS TO PROTECTED ROUTES AFTER LOGOUT
    window.location.href = "/";
  },
};
