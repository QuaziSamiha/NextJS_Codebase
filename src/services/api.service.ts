import { axiosInstance } from "@/lib/axios/axiosInstance";

type HttpMethod = "POST" | "PATCH" | "PUT" | "DELETE";

export const apiService = {
  // A single method to handle all mutations (POST, PATCH, etc.)
  mutation: async (
    method: HttpMethod,
    endpoint: string,
    data: Record<string, unknown> | FormData,
  ) => {
    const config =
      data instanceof FormData
        ? { headers: { "Content-Type": "multipart/form-data" } }
        : {};

    try {
      // Dynamically call axiosInstance[method] (e.g., axiosInstance.post)
      const response = await axiosInstance({
        method,
        url: endpoint,
        data,
        ...config,
      });
      return response.data; // Return the data directly
    } catch (error) {
      throw error; // THROW so TanStack Query picks it up!
    }
  },
};
