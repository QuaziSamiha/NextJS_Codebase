import { axiosInstance } from "@/lib/axios/axiosInstance";
import { IGenericErrorResponse } from "@/types/response.type";
import { QueryKey, useQuery, UseQueryOptions } from "@tanstack/react-query";
import { toast } from "react-toastify";

type CustomQueryOptions<T> = Omit<
  UseQueryOptions<T, IGenericErrorResponse, T, QueryKey>,
  "queryKey" | "queryFn"
>;

export const useGet = <T>(
  endpoint: string,
  queryKey: string[],
  queryParams?: Record<string, unknown>,
  shouldFetch: boolean = true,
  options?: CustomQueryOptions<T>,
) => {
  return useQuery<T, IGenericErrorResponse>({
    queryKey: queryKey,
    queryFn: async () => {
      try {
        const response = await axiosInstance.get(endpoint, {
          params: queryParams,
        });
        return response.data;
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message || "Failed to fetch data.");
        } else {
          toast.error("Failed to fetch data.");
        }
        throw error;
      }
    },
    enabled: shouldFetch,
    ...options,
  });
};
