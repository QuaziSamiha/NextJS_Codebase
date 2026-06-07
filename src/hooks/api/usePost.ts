import { apiService } from "@/services/api.service";
import { IGenericErrorResponse, IResponseSuccess } from "@/types/response.type";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

export const usePost = <T>(
  endpoint: string,
  onSuccess?: (data: T) => void,
  onError?: (error: IGenericErrorResponse) => void,
) => {
  return useMutation({
    mutationFn: (data: Record<string, unknown> | FormData) =>
      apiService.mutation("POST", endpoint, data) as Promise<IResponseSuccess>,

    onSuccess: (response: IResponseSuccess) => {
      // 1. Check the status from the standardized object
      console.log(response);
      const { statusCode, message, data } = response;
      if (statusCode >= 200 && statusCode < 300) {
        toast.success(message || "Operation successful");
      } else if (statusCode >= 400 && statusCode < 500) {
        if (Array.isArray(message)) {
          message.forEach((msg: string) => toast.error(msg));
        } else {
          toast.error(message ?? "Action failed");
        }
      } else {
        toast.error("Something went wrong. Please try again later.");
      }

      // 2. Pass the nested data (the User object) to the component
      if (onSuccess) {
        onSuccess(data as T);
      }
    },

    onError: (error: IGenericErrorResponse) => {
      toast.error(error.message);
      if (onError) onError(error);
    },
  });
};


// import { useMutation } from "@tanstack/react-query";
// import { toast } from "react-toastify";
// import { IGenericErrorResponse, IResponseSuccess } from "@/types/response.type";
// import { apiService } from "@/services/api.service";

// export const usePost = <T extends IResponseSuccess>(
//   endpoint: string,
//   onSuccess?: (data: T) => void,
//   onError?: (error: IGenericErrorResponse) => void,
// ) => {
//   return useMutation({
//     mutationFn: (data: Record<string, unknown>) =>
//       apiService.mutation("POST", endpoint, data) as Promise<IResponseSuccess>,
//     onSuccess: (data: IResponseSuccess) => {
//       console.log("toast message from usePost =>", data);

//       if (data.statusCode >= 200 && data.statusCode < 300) {
//         toast.success(data.message);
//       } else if (data.statusCode >= 400 && data.statusCode < 500) {
//         if (Array.isArray(data.message)) {
//           data.message.forEach((message: string) => {
//             toast.error(message);
//           });
//         } else {
//           toast.error(data.message ?? "Create failed");
//         }
//       } else {
//         toast.error("Something went wrong. Please try again later.");
//       }

//       if (onSuccess) {
//         onSuccess(data as T);
//       }
//     },
//     onError: (error: IGenericErrorResponse) => {
//       toast.error(error.message);
//       if (onError) onError(error);
//     },
//   });
// };
