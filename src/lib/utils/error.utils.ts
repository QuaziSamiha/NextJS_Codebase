import { isAxiosError } from "axios";
import { IGenericErrorResponse } from "@/types/response.type";

export function extractErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    const data = error.response?.data as IGenericErrorResponse | undefined;
    if (data?.message) {
      return Array.isArray(data.message) ? data.message[0] : data.message;
    }
    return error.message || "An unexpected error occurred.";
  }

  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof (error as { message: unknown }).message === "string"
  ) {
    const msg = (error as IGenericErrorResponse).message;
    return Array.isArray(msg) ? msg[0] : msg;
  }

  return "Network error. Please try again.";
}
