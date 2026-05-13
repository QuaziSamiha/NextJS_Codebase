import { axiosInstance } from "@/lib/axios/axiosInstance";
import { IGenericErrorResponse } from "@/types/response.type";
import { QueryKey, useQuery, UseQueryOptions } from "@tanstack/react-query";
import { toast } from "react-toastify";

type CustomQueryOptions<T> = Omit<
  UseQueryOptions<T, IGenericErrorResponse, T, QueryKey>,
  "queryKey" | "queryFn"
>;

export const useGetAll = <T>(
  endpoint: string,
  queryKey: string[],
  queryParams?: Record<string, unknown>,
  options?: CustomQueryOptions<T>,
  shouldFetch: boolean = true,
) => {
  return useQuery<T, IGenericErrorResponse>({
    queryKey,
    queryFn: async (): Promise<T> => {
      try {
        const response = await axiosInstance.get<T>(endpoint, {
          params: queryParams,
        });
        return response.data as T;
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

// import { axiosInstance } from "@/lib/axios/axiosInstance";
// import { IGenericErrorResponse } from "@/types/response.type";
// import { QueryKey, useQuery, UseQueryOptions } from "@tanstack/react-query";
// import { toast } from "react-toastify";

// type CustomQueryOptions<T> = Omit<
//   UseQueryOptions<T, IGenericErrorResponse, T, QueryKey>,
//   "queryKey" | "queryFn"
// >;

// export const useGetAll = <T>(
//   endpoint: string,
//   queryKey: string[],
//   queryParams?: Record<string, unknown>,
//   options?: CustomQueryOptions<T>,
//   shouldFetch: boolean = true,
// ) => {
//   return useQuery<T, IGenericErrorResponse>({
//     queryKey,
//     queryFn: async (): Promise<T> => {
//       try {
//         const response = await axiosInstance.get<T>(endpoint, {
//           params: queryParams,
//         });
//         return response as T;
//       } catch (error) {
//         if (error instanceof Error) {
//           toast.error(error.message || "Failed to fetch data.");
//         } else {
//           toast.error("Failed to fetch data.");
//         }
//         throw error;
//       }
//     },
//     enabled: shouldFetch,
//     ...options,
//   });
// };
