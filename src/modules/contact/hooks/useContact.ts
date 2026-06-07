"use client";

import { useGet } from "@/hooks/api/useGet";
import { useGetAll } from "@/hooks/api/useGetAll";
import { usePatch } from "@/hooks/api/usePatch";
import { IContactInfo, IContactMessage } from "../types/contact.types";
import { IGenericResponse, IMeta } from "@/types/response.type";

export const useContactInfo = () => {
  return useGet<IGenericResponse<IContactInfo>>(
    "/contact/info",
    ["contact-info"],
  );
};

export const useContactMessages = (params: {
  page?: number;
  limit?: number;
  search?: string;
}) => {
  return useGetAll<{ data: IContactMessage[]; meta: IMeta }>(
    "/contact/messages",
    ["contact-messages", JSON.stringify(params)],
    { page: params.page ?? 1, limit: params.limit ?? 10, search: params.search },
  );
};

export const useUpdateContactInfo = (onSuccess?: (data: IContactInfo) => void) => {
  return usePatch<IContactInfo>("/contact/info", onSuccess);
};
