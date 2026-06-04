import { apiService } from "@/services/api.service";
import { IGenericErrorResponse, IResponseSuccess } from "@/types/response.type";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useApiError } from "./useApiError";

export const usePatch = <T>(
  endpoint: string,
  onSuccess?: (data: T) => void,
  onError?: (error: IGenericErrorResponse) => void,
) => {
  const handleError = useApiError();

  return useMutation({
    mutationFn: (data: Record<string, unknown> | FormData) =>
      apiService.mutation("PATCH", endpoint, data) as Promise<IResponseSuccess<T>>,

    onSuccess: (response: IResponseSuccess<T>) => {
      const { statusCode, message, data } = response;

      if (statusCode >= 200 && statusCode < 300) {
        const msg = Array.isArray(message) ? message[0] : message;
        toast.success(msg || "Updated successfully");
      } else if (statusCode >= 400 && statusCode < 500) {
        if (Array.isArray(message)) {
          message.forEach((msg: string) => toast.error(msg));
        } else {
          toast.error(message ?? "Update failed");
        }
      } else {
        toast.error("Something went wrong. Please try again later.");
      }

      onSuccess?.(data);
    },

    onError: (error: IGenericErrorResponse) => {
      handleError(error);
      onError?.(error);
    },

    retry: false,
  });
};
