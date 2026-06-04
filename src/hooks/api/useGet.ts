import { axiosInstance } from "@/lib/axios/axiosInstance";
import { IGenericErrorResponse } from "@/types/response.type";
import { QueryKey, useQuery, UseQueryOptions } from "@tanstack/react-query";
import { useApiError } from "./useApiError";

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
  const handleError = useApiError();

  return useQuery<T, IGenericErrorResponse>({
    queryKey,
    queryFn: async () => {
      const response = await axiosInstance.get(endpoint, {
        params: queryParams,
      });
      return response.data;
    },
    enabled: shouldFetch,
    retry: 2,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 10000),
    throwOnError: (error) => {
      handleError(error);
      return false;
    },
    ...options,
  });
};
