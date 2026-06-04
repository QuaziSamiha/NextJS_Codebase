import { extractErrorMessage } from "@/lib/utils/error.utils";
import { toast } from "react-toastify";
import { useCallback } from "react";

export function useApiError() {
  return useCallback((error: unknown) => {
    const message = extractErrorMessage(error);
    toast.error(message);
  }, []);
}
